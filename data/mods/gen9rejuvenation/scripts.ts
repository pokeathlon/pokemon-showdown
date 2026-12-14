import { Battle } from '../../../sim/battle';
import { Pokemon } from '../../../sim/pokemon';
import { Field } from '../../../sim/field';
import { BattleActions } from '../../../sim/battle-actions';

import type { ItemData } from '../../../sim/dex-items';
import type { AbilityData } from '../../../sim/dex-abilities';
import type { ConditionData } from '../../../sim/dex-conditions';
import type { MoveData, SecondaryEffect } from '../../../sim/dex-moves';

declare module '../../../sim/dex-moves' {
	interface ActiveMove {
		fieldType?: string;
		terrainType?: string;
	}
}

type FieldOverrides<T> = {[id: string]: {[K in keyof T]?: T[K] | null}};

declare module '../../../sim/dex-conditions' {
	interface Condition {
		fieldType?: string;
		specialTypes?: string[];
		bindingDivisors?: {[id: string]: number | ((this: Battle) => number | undefined)};
		statusShields?: string[];
		floatingAbilities?: string[];
		weatherCombination?: [string[], string[]];
		blockedTerrains?: true | string[];
		restoreOnResume?: boolean;
		subLayers?: string[];
		switchOrder?: number;
		reflectMiss?: (this: Battle, pokemon: Pokemon, target: Pokemon, move: ActiveMove) => boolean;
		afterMiss?: (this: Battle, pokemon: Pokemon, target: Pokemon, move: ActiveMove) => void;
		damageRoll?: (this: Battle, damage: number) => number | undefined;
		amuletBlocksCrit?: boolean;
		fieldAbilities?: FieldOverrides<AbilityData>;
		fieldItems?: FieldOverrides<ItemData>;
		seed?: {item: string, onUseItem: NonNullable<ItemData['onUseItem']>};
		fieldMoves?: FieldOverrides<MoveData>;
		fieldSetters?: {[move: string]: Partial<MoveData>};
		pledges?: [string, string];
		blocksCombinations?: boolean;
		fieldConditions?: FieldOverrides<ConditionData>;
		camouflageCheckType?: string;
		camouflageType?: (this: Battle) => string;
		afterTypeChange?: (this: Battle) => void;
		naturePower?: string | ((this: Battle) => string);
		secretPower?: SecondaryEffect | ((this: Battle) => SecondaryEffect);
	}
}

const fieldMoves: {[id: string]: Partial<MoveData>} = {
	camouflage: {
		onHit(target) {
			const field = this.field.terrain ? this.field.getTerrain() : this.field.getBattlefield();
			const current = target.getTypes().join();
			if (field.camouflageCheckType === current) return false;
			const newType = field.camouflageType?.call(this) || field.fieldType;
			if (!newType || (!field.camouflageCheckType && current === newType) || !target.setType(newType)) return false;
			field.afterTypeChange?.call(this);
			this.add('-start', target, 'typechange', newType);
		},
	},
	naturepower: {
		onTryHit(target, pokemon) {
			const field = this.field.battlefield ? this.field.getBattlefield() : this.field.getTerrain();
			const move = typeof field.naturePower === 'function' ? field.naturePower.call(this) : field.naturePower || 'Tri Attack';
			this.actions.useMove(move, pokemon, {target});
			return null;
		},
	},
	secretpower: {
		onModifyMove(move) {
			const field = this.field.terrain ? this.field.getTerrain() : this.field.getBattlefield();
			if (field.id) {
				const secondary = typeof field.secretPower === 'function' ? field.secretPower.call(this) : field.secretPower;
				move.secondaries = secondary ? [this.dex.deepClone(secondary)] : [];
			}
		},
	},
	terrainpulse: {
		onModifyType(move) {
			const field = this.field.terrain ? this.field.getTerrain() : this.field.getBattlefield();
			move.type = field.camouflageType?.call(this) || field.fieldType || 'Normal';
			field.afterTypeChange?.call(this);
		},
		onModifyMove(move) {
			const field = this.field.terrain ? this.field.getTerrain() : this.field.getBattlefield();
			if (field.fieldType) move.basePower *= 2;
		},
	},
	shelter: {
		volatileStatus: 'shelter',
		condition: {
			onSourceModifyDamage(damage, source, target, move) {
				const field = this.field.terrain ? this.field.getTerrain() : this.field.getBattlefield();
				const type = field.fieldType || 'Normal';
				if (move.type === type || move.fieldType === type || move.terrainType === type) return this.chainModify(0.5);
			},
		},
	},
};

const mimicry: Partial<AbilityData> = {
	onBattlefieldChange(pokemon) {
		this.singleEvent('TerrainChange', this.effect, this.effectState, pokemon);
	},
	onTerrainChange(pokemon) {
		const field = this.field.terrain ? this.field.getTerrain() : this.field.getBattlefield();
		const type = field.camouflageType?.call(this) || field.fieldType;
		const types = type ? [type] : pokemon.baseSpecies.types;
		const addedType = pokemon.addedType;
		if (pokemon.getTypes(true).join() === types.join() || !pokemon.setType(types)) return;
		field.afterTypeChange?.call(this);
		if (type || pokemon.transformed) {
			this.add('-start', pokemon, 'typechange', types.join('/'), '[from] ability: Mimicry');
			if (!type) this.hint("Transform Mimicry changes you to your original un-transformed types.");
		} else {
			this.add('-activate', pokemon, 'ability: Mimicry');
			this.add('-end', pokemon, 'typechange', '[silent]');
		}
		if (addedType) {
			pokemon.addType(addedType);
			if (types.includes(addedType)) {
				this.add('-end', pokemon, 'typeadd', '[silent]');
			} else {
				this.add('-start', pokemon, 'typeadd', addedType, '[silent]');
			}
		}
	},
};

const partiallyTrapped: Partial<ConditionData> = {
	onStart(pokemon, source) {
		this.add('-activate', pokemon, 'move: ' + this.effectState.sourceEffect, '[of] ' + source);
		const move = this.effectState.sourceEffect.id;
		const field = this.dex.conditions.get(this.field.effectiveBattlefield());
		const terrain = this.dex.conditions.get(this.field.effectiveTerrain());
		const divisor = field.bindingDivisors?.[move] ?? terrain.bindingDivisors?.[move];
		this.effectState.boundDivisor = (typeof divisor === 'function' ? divisor.call(this) : divisor) ?? (source.hasItem('bindingband') ? 6 : 8);
	},
};

const interceptiumMoves: {[id: string]: string[]} = {
	interceptiumzparagon: ['Unleashed Power', 'Blinding Speed', 'Elysian Shield', 'Domain Shift'],
	interceptiumzrenegade: ['Unleashed Power', 'Blinding Speed', 'Chthonic Malady', 'Domain Shift'],
};

export const Scripts: ModdedBattleScriptsData & Pick<Battle, 'add'> & {pokemon: Pick<Pokemon, 'setType' | 'getStatus' | 'runStatusImmunity'>} = {
	inherit: 'gen9',
	init() {
		if (this.currentMod === 'gen9rejuvenation') {
			delete this.data.PokemonGoData.meltan;
			this.modData('Rulesets', 'obtainableformes').onChangeSet = function (set: PokemonSet) {
				if (set.species === 'Silvally-Unknown' && !set.teraType) set.teraType = 'Normal';
			};
			this.modData('Rulesets', 'megaformeclause').onValidateSet = function (set: PokemonSet) {
				const species = this.dex.species.get(set.species);
				const item = this.dex.items.get(set.item);
				if (item.megaStone && !species.isMega && !item.megaStone[species.name]) {
					return [`${set.species} cannot hold ${set.item}.`];
				}
			};
		}
		const actions = this.data.Scripts.actions = {...this.data.Scripts.actions};
		const accuracy = actions.hitStepAccuracy || BattleActions.prototype.hitStepAccuracy;
		actions.hitStepAccuracy = function (this: BattleActions, targets: Pokemon[], pokemon: Pokemon, move: ActiveMove) {
			const battle = this.battle;
			const field = battle.field.getBattlefield();
			if (!field.reflectMiss && !field.afterMiss) return accuracy.call(this, targets, pokemon, move);

			const roll = battle.randomChance;
			const event = battle.event;
			return targets.map(target => {
				let missed = false;
				battle.randomChance = function (chance, outOf) {
					if (this.event !== event || outOf !== 100) return roll.call(this, chance, outOf);
					this.randomChance = roll;
					if (roll.call(this, chance, outOf)) return true;
					if (this.field.getBattlefield().reflectMiss?.call(this, pokemon, target, move)) return true;
					missed = true;
					return false;
				};
				try {
					const [hit] = accuracy.call(this, [target], pokemon, move);
					if (missed) battle.field.getBattlefield().afterMiss?.call(battle, pokemon, target, move);
					return hit;
				} finally {
					battle.randomChance = roll;
				}
			});
		};
		type Callback = (this: Battle, ...args: any[]) => any;
		const handlers = new Map<string, {battlefields: Map<string, Callback | null>, terrains: Map<string, Callback | null>}>();
		for (const [id, changes] of Object.entries({...fieldMoves, mimicry})) {
			const table = id === 'mimicry' ? 'Abilities' : 'Moves';
			if (!this.data[table][id]) continue;
			const data = this.modData(table, id);
			for (const [key, change] of Object.entries(changes)) {
				const original = data[key];
				if (typeof original !== 'function' || typeof change !== 'function') {
					data[key] = change;
					continue;
				}
				data[key] = function (this: Battle, ...args: any[]) {
					if (this.dex.currentMod !== 'gen9rejuvenation' && !this.field.battlefield && !this.field.terrain) return original.apply(this, args);
					if (this.field.terrain && !this.field.getTerrain().fieldType && (id !== 'naturepower' || !this.field.battlefield)) {
						return original.apply(this, args);
					}
					return (change as Callback).apply(this, args);
				};
			}
		}
		Object.assign(this.modData('Conditions', 'partiallytrapped'), partiallyTrapped);
		const conditions = {...this.data.Conditions};
		for (const [id, move] of Object.entries(this.data.Moves)) {
			if (move.condition?.effectType === 'Battlefield' || move.condition?.effectType === 'Terrain') conditions[id] = move.condition;
		}
		const weatherFields: string[] = [];
		const pledgeFields: {[move: string]: {[partner: string]: string}} = {};
		for (const [field, condition] of Object.entries(conditions)) {
			if (condition.weatherCombination) weatherFields.push(field);
			for (const [id, setter] of Object.entries(condition.fieldSetters || {})) {
				if (this.data.Moves[id]) Object.assign(this.modData('Moves', id), setter);
			}
			if (condition.pledges) {
				const [first, second] = condition.pledges;
				(pledgeFields[first] ||= {})[second] = field;
				(pledgeFields[second] ||= {})[first] = field;
			}
		}
		this.data.Scripts.weatherFields = weatherFields;
		for (const id of Object.keys(pledgeFields)) {
			this.modData('Moves', id).onAfterMove = function (this: Battle, source: Pokemon, target: Pokemon, move: ActiveMove) {
				const field = this.field.getBattlefield();
				if ((!source.moveThisTurnResult && !move.sourceEffect) || field.blocksCombinations) return;
				const state = this.field.battlefieldState;
				if (field.pledges?.includes(move.id)) {
					state.duration = source.hasItem('amplifieldrock') ? 7 : 4;
					return;
				}
				const partner = move.sourceEffect in pledgeFields ? move.sourceEffect : state.pledge;
				const next = pledgeFields[id][partner];
				if (next) this.field.setBattlefield(next, source, move);
				else state.pledge = move.id;
			};
		}
		for (const [field, condition] of Object.entries(conditions)) {
			if (condition.fieldType) {
				const terrain = condition.effectType === 'Terrain';
				const tryHit = condition.onTryHit;
				condition.onTryHit = function (target, source, move) {
					const type = terrain ? move.terrainType : move.fieldType;
					if (type && move.category !== 'Status' && target !== source) {
						if (!this.suppressingAbility(target) && (
							(type === 'Electric' && target.hasAbility(['lightningrod', 'motordrive', 'voltabsorb'])) ||
							(type === 'Fire' && target.hasAbility(['flashfire', 'wellbakedbody'])) ||
							(type === 'Water' && target.hasAbility(['dryskin', 'stormdrain', 'waterabsorb'])) ||
							(type === 'Grass' && target.hasAbility('sapsipper')) || (type === 'Rock' && target.hasAbility('coalfurnace')) ||
							(type === 'Ghost' && target.hasAbility('souleater')) || (type === 'Ground' && target.hasAbility('eartheater')) ||
							(type === 'Dark' && field === 'infernalfield' && target.hasAbility('souleater'))
						)) {
							const result = this.singleEvent('TryHit', target.getAbility(), target.abilityState, target, source, {...move, type});
							if (!result) return result;
						}
						if ((type === 'Fire' && target.hasItem('druddigoncrest')) || (type === 'Grass' && target.hasItem('whiscashcrest')) ||
							(type === 'Ground' && target.hasItem('skuntankcrest')) || (target.species.baseSpecies === 'Genesect' &&
							this.field.isBattlefield('glitchfield') && target.getItem().onDrive === type)) {
							const result = this.singleEvent('TryHit', target.getItem(), target.itemState, target, source, {...move, type});
							if (!result) return result;
						}
						if (!(type === 'Ghost' && field === 'hauntedfield') && !target.runImmunity(type, true)) return null;
					}
					return typeof tryHit === 'function' ? tryHit.call(this, target, source, move) : tryHit;
				};
				const damagingHit = condition.onDamagingHit;
				condition.onDamagingHit = function (damage, target, source, move) {
					const type = terrain ? move.terrainType : move.fieldType;
					if (type && type !== move.type) {
						if ((type === 'Dark' && target.hasAbility('justified')) ||
							(['Bug', 'Dark', 'Ghost'].includes(type) && !['Bug', 'Dark', 'Ghost'].includes(move.type) && target.hasAbility('rattled')) ||
							(['Water', 'Fire'].includes(type) && !['Water', 'Fire'].includes(move.type) && target.hasAbility('steamengine')) ||
							(type === 'Water' && target.hasAbility('watercompaction')) || (type === 'Fire' && target.hasAbility('thermalexchange'))) {
							this.singleEvent('DamagingHit', target.getAbility(), target.abilityState, target, source, {...move, type}, damage);
						}
						if ((type === 'Water' && target.hasItem(['absorbbulb', 'luminousmoss'])) ||
							(type === 'Electric' && target.hasItem('cellbattery')) || (type === 'Ice' && target.hasItem('snowball'))) target.useItem();
					}
					damagingHit?.call(this, damage, target, source, move);
				};
				condition.onEffectiveness ??= function (typeMod, target, type, move) {
					if (move.fieldType && !terrain) return typeMod + this.dex.getEffectiveness(move.fieldType, type);
				};
			}
			if (condition.seed && this.data.Items[condition.seed.item] && !this.data.Items[condition.seed.item].onUseItem) {
				const item = this.modData('Items', condition.seed.item);
				item.onStart = function (this: Battle, pokemon: Pokemon) {
					const active = this.field.battlefield ? this.field.getBattlefield() : this.dex.conditions.get(this.field.effectiveTerrain(pokemon));
					if (!pokemon.ignoringItem() && active.seed?.item === pokemon.item) pokemon.useItem();
				};
				item.onBattlefieldChange = function (this: Battle, pokemon: Pokemon) {
					if (pokemon.ignoringItem()) return;
					const active = this.field.battlefield ? this.field.getBattlefield() : this.dex.conditions.get(this.field.effectiveTerrain(pokemon));
					if (active.seed?.item === pokemon.item) pokemon.useItem();
				};
				item.onTerrainChange = function (this: Battle, pokemon: Pokemon) {
					if (!this.field.battlefield && !pokemon.ignoringItem() && this.dex.conditions.get(this.field.effectiveTerrain(pokemon)).seed?.item === pokemon.item) pokemon.useItem();
				};
				item.onUseItem = function (this: Battle, used: Item, pokemon: Pokemon) {
					const active = this.field.battlefield ? this.field.getBattlefield() : this.dex.conditions.get(this.field.effectiveTerrain(pokemon));
					if (active.seed?.item === used.id) active.seed.onUseItem.call(this, used, pokemon);
				};
			}
			for (const kind of ['fieldMoves', 'fieldAbilities', 'fieldConditions', 'fieldItems'] as const) {
				for (const [id, changes] of Object.entries(condition[kind] || {})) {
					const table = kind === 'fieldMoves' ? 'Moves' : kind === 'fieldAbilities' ? 'Abilities' : kind === 'fieldItems' ? 'Items' :
						this.data.Conditions[id] ? 'Conditions' : this.data.Moves[id]?.condition ? 'Moves' : 'Abilities';
					if (!this.data[table][id]) continue;
					for (const [event, callback] of Object.entries(changes)) {
						const key = kind + ':' + id + ':' + event;
						let overrides = handlers.get(key);
						if (!overrides) {
							overrides = {battlefields: new Map(), terrains: new Map()};
							handlers.set(key, overrides);
							const data = this.modData(table, id);
							const effect = kind === 'fieldConditions' && table !== 'Conditions' ? (data.condition = {...data.condition}) : data;
							const original = effect[event];
							const {battlefields, terrains} = overrides;
							effect[event] = function (this: Battle, ...args: any[]) {
								const field = this.field.battlefield;
								if (battlefields.has(field) && this.field.isBattlefield(field)) return battlefields.get(field)?.apply(this, args);
								if (terrains.size) {
									const terrain = this.field.effectiveTerrain();
									if (terrains.has(terrain)) return terrains.get(terrain)?.apply(this, args);
								}
								return typeof original === 'function' ? original.apply(this, args) : original;
							};
						}
						const active = condition.effectType === 'Terrain' ? overrides.terrains : overrides.battlefields;
						active.set(field, callback as Callback | null);
					}
				}
			}
		}
	},
	add(this: Battle, ...parts) {
		if (this.event.effect?.effectType === 'Move' && this.event.effect.id === 'nosebombardment' && this.event.effect.hit === -1) return;
		if (parts[0] === 'turn') {
			const state = this.field.battlefieldState;
			for (const key of [
				'growth', 'hype', 'electricModifierIndex', 'flooding', 'pollution', 'melting', 'transformation', 'dragonden', 'volcanic',
			]) {
				if (state[key]) parts.push(`[${key}] ${state[key]}`);
			}
			if (state.crystalTypes) parts.push(`[crystalType] ${state.crystalTypes[state.crystalIndex]}`);
			if (this.field.terrainState.flooding) parts.push(`[terrainFlooding] ${this.field.terrainState.flooding}`);
			if (this.field.terrainState.corrosion) parts.push(`[corrosion] ${this.field.terrainState.corrosion}`);
		}
		Battle.prototype.add.call(this, ...parts);
	},
	checkMoveBypassesProtect(move, attacker, defender, blockStatus = true) {
		if (move.id === 'beasthunter') {
			defender.getMoveHitData(move).bypassProtect = true;
			return true;
		}
		if (!blockStatus) blockStatus = !!this.field.getBattlefield().statusShields?.includes(this.effect.id);
		return Battle.prototype.checkMoveBypassesProtect.call(this, move, attacker, defender, blockStatus);
	},
	getActionSpeed(action) {
		if (action.choice === 'move' && action.zmove && interceptiumMoves[action.pokemon.item] &&
			!this.validTargetLoc(action.targetLoc, action.pokemon, this.dex.moves.get(action.zmove).target)) {
			action.originalTarget = this.getRandomTarget(action.pokemon, action.zmove);
			if (action.originalTarget) action.targetLoc = action.pokemon.getLocOf(action.originalTarget);
		}
		Battle.prototype.getActionSpeed.call(this, action);
		if (action.choice === 'switch') action.order = this.field.getBattlefield().switchOrder ?? action.order;
	},
	fieldEvent(eventid, targets) {
		const twice = eventid === 'Residual' && this.getAllActive().some(p => p.species.id === 'celebi' && p.hasItem('celebicrest'));
		Battle.prototype.fieldEvent.call(this, eventid, targets);
		if (twice && !this.ended) Battle.prototype.fieldEvent.call(this, eventid, targets);
	},
	field: {
		setBattlefield(this: Field, status, source, sourceEffect) {
			const previous = this.battlefield;
			const state = this.battlefieldState;
			const changed = Field.prototype.setBattlefield.call(this, status, source, sourceEffect);
			if (!changed) return false;
			if (sourceEffect?.effectType === 'Move' && (sourceEffect.flags.pledgecombo || ['conversion', 'conversion2', 'domainshift'].includes(sourceEffect.id))) {
				if (sourceEffect.flags.pledgecombo) this.battlefieldState.duration = this.battlefieldState.source.hasItem('amplifieldrock') ? 7 : 4;
				if (previous) {
					delete state.pledge;
					delete state.conversion;
					this.battlefieldState.previous = {id: previous, state, turn: this.battle.turn};
				}
			}
			if (this.getBattlefield().subLayers?.includes(previous)) {
				this.battlefieldState.subLayer = previous;
			}
			return true;
		},
		setTerrain(this: Field, status, source, sourceEffect) {
			const blocked = this.getBattlefield().blockedTerrains;
			if (blocked === true || blocked?.includes(this.battle.dex.conditions.get(status).id)) return false;
			return Field.prototype.setTerrain.call(this, status, source, sourceEffect);
		},
		clearBattlefield(this: Field) {
			let previous = this.battlefieldState.previous;
			const elapsed = this.battle.turn + (this.battlefieldState.duration === 0 ? 1 : 0);
			if (!Field.prototype.clearBattlefield.call(this)) return false;
			while (previous) {
				const remaining = previous.state.duration && previous.state.duration - (elapsed - previous.turn);
				if (remaining == null || !previous.state.duration || remaining > 0) {
					this.battlefield = previous.id;
					this.battlefieldState = previous.state;
					if (this.getBattlefield().restoreOnResume) {
						this.battle.singleEvent('FieldStart', this.getBattlefield(), previous.state, this, previous.state.source);
					}
					this.battlefieldState.duration = remaining;
					this.battle.add('-fieldstart', 'move: ' + this.getBattlefield().name, ...(!remaining ? ['[permanent]'] : []));
					this.battle.eachEvent('BattlefieldChange');
					break;
				}
				previous = previous.state.previous;
			}
			return true;
		},
		setWeather(this: Field, status, source, sourceEffect) {
			if (this.isBattlefield('frozendimensionalfield') && this.battle.toID(status) === 'snowscape') status = 'hail';
			const oldWeather = this.weather;
			const changed = Field.prototype.setWeather.call(this, status, source, sourceEffect);
			if (!changed) return changed;
			for (const id of this.battle.dex.data.Scripts.weatherFields as string[]) {
				const condition = this.battle.dex.conditions.get(id);
				const [first, second] = condition.weatherCombination!;
				if (!(first.includes(oldWeather) && second.includes(this.weather)) && !(second.includes(oldWeather) && first.includes(this.weather))) continue;
				if (condition.effectType === 'Terrain') {
					if (!this.battlefield || this.getBattlefield().weatherCombination) continue;
					if (this.setTerrain(id, this.weatherState.source) || this.terrain === id) this.terrainState.duration = this.weatherState.duration;
				} else if (!this.battlefield || this.battlefield === id) {
					this.setBattlefield(id, this.weatherState.source);
					this.battlefieldState.duration = this.weatherState.duration;
					this.battlefieldState.weatherRainbow = true;
				}
			}
			return changed;
		},
		clearWeather(this: Field) {
			const cleared = Field.prototype.clearWeather.call(this);
			if (cleared && this.getTerrain().weatherCombination) this.clearTerrain();
			if (cleared && this.battlefieldState.weatherRainbow) this.clearBattlefield();
			return cleared;
		},
	},
	pokemon: {
		deductPP(move, amount, target) {
			if (this.battle.activeMove?.isZ === this.item &&
				interceptiumMoves[this.item]?.includes(this.battle.dex.moves.get(move).name)) return 1;
			return Pokemon.prototype.deductPP.call(this, move, amount, target);
		},
		getSwitchRequestData(forAlly) {
			const entry = Pokemon.prototype.getSwitchRequestData.call(this, forAlly);
			if (this.isActive && !this.transformed && !this.volatiles['powertrick'] && this.hasItem([
				'castformcrest', 'claydolcrest', 'dedennecrest', 'delcattycrest', 'infernapecrest', 'magcargocrest',
				'reunicluscrest', 'typhlosioncrest', 'goldenapple',
			])) entry.stats = {...this.storedStats};
			const reflector = this.ability === 'reflector' ? this.abilityState : this.volatiles['ability:reflector'];
			return {
				...entry,
				hpType: interceptiumMoves[this.item] ? this.hpType : undefined,
				innates: this.ability === 'silvallycrest' || this.itemState.disguiseAbility ?
					Object.keys(this.volatiles).filter(id => id.startsWith('ability:')).map(id => id.slice(8)) : undefined,
				mirrorBeamTypes: reflector && this.hasAbility('reflector') ? [...(reflector.types || []), this.baseSpecies.types[0]] : undefined,
				furyCutter: this.volatiles['furycutter']?.multiplier,
				happiness: (this.species.id === 'luvdisc' && this.item === 'luvdisccrest') ||
					this.moveSlots.some(slot => ['pikapapow', 'veeveevolley'].includes(slot.id)) ? this.happiness : undefined,
			};
		},
		getMoveRequestData() {
			const request = Pokemon.prototype.getMoveRequestData.call(this);
			const moves = interceptiumMoves[this.item];
			if (moves && request.canZMove) {
				for (let i = request.moves.length; i < moves.length; i++) {
					const move = this.battle.dex.moves.get(moves[i]);
					request.moves.push({move: move.name, id: move.id, target: move.target, disabled: true, pp: 0, maxpp: 0});
					request.canZMove.push({move: move.name, target: move.target});
				}
			}
			return request as ReturnType<NonNullable<ModdedBattlePokemon['getMoveRequestData']>>;
		},
		hasAbility(ability) {
			if (Pokemon.prototype.hasAbility.call(this, ability)) return true;
			if (this.ability !== 'silvallycrest' && !(this.illusion && this.itemState.disguiseAbility)) return false;
			const ids = Array.isArray(ability) ? ability : [ability];
			return ids.some(id => this.volatiles['ability:' + toID(id)]) && !this.ignoringAbility();
		},
		setType(this: Pokemon, type, enforce = false) {
			if (this.ability === 'silvallycrest' && this.battle.effect?.id === 'ability:protean' && !this.terastallized) enforce = true;
			return Pokemon.prototype.setType.call(this, type, enforce);
		},
		getTypes(excludeAdded, preterastallized) {
			const types = Pokemon.prototype.getTypes.call(this, excludeAdded, preterastallized);
			return this.addedType && !excludeAdded ? [...new Set(types)] : types;
		},
		getStatus(this: Pokemon) {
			if (this.species?.id === 'suicune' && this.hasItem('suicunecrest')) return this.battle.dex.conditions.get('');
			return Pokemon.prototype.getStatus.call(this);
		},
		runStatusImmunity(this: Pokemon, type, message) {
			if (type === 'sandstorm' && this.volatiles['desertsmark']) return !this.fainted;
			return Pokemon.prototype.runStatusImmunity.call(this, type, message);
		},
		effectiveWeather(sourceEffect, message) {
			const user = this.battle.event?.id === 'WeatherModifyDamage' ? this.battle.event.target : this;
			if (user instanceof Pokemon) {
				if (user.species.id === 'sunflora' && user.hasItem('sunfloracrest')) return toID('sunnyday');
				if (user.alliesAndSelf().some(ally => ally.species.id === 'raikou' && ally.hasItem('raikoucrest'))) return toID('raindance');
			}
			return Pokemon.prototype.effectiveWeather.call(this, sourceEffect, message);
		},
	isGrounded(negateImmunity = false) {
		const floatingAbilities = this.battle.field.getBattlefield().floatingAbilities;
		if ('gravity' in this.battle.field.pseudoWeather && !(this.hasAbility('gravitycontrol') && !this.battle.suppressingAbility(this)) && !(floatingAbilities && this.hasAbility(floatingAbilities))) return true;
		if ('ingrain' in this.volatiles && this.battle.gen >= 4) return true;
		if ('smackdown' in this.volatiles) return true;
		if ('groundingstomp' in this.volatiles) return true;
		const item = (this.ignoringItem() ? '' : this.item);
		if (item === 'ironball' && !this.battle.field.isBattlefield('deepearthfield')) return true;
		// If a Fire/Flying type uses Burn Up and Roost, it becomes ???/Flying-type, but it's still grounded.
		if (!negateImmunity && this.hasType('Flying') && !(this.hasType('???') && 'roost' in this.volatiles)) return false;
		if (this.hasAbility(['levitate', 'eelevate', 'solaridol', 'lunaridol', 'gravitycontrol']) && !this.battle.suppressingAbility(this)) return null;
		if ('magnetrise' in this.volatiles) return false;
		if ('telekinesis' in this.volatiles) return false;
		if (item === 'probopasscrest' && this.species.id === 'probopass') return false;
		if (floatingAbilities && this.hasAbility(floatingAbilities)) return false;
		return item !== 'airballoon';
	}
	},
	actions: {
		inherit: true,
		getZMove(move, pokemon, skipChecks) {
			if (move.id === 'mirrorbeam' && pokemon.hasAbility('reflector')) move = {...move, type: pokemon.baseSpecies.types[0]};
			const moves = interceptiumMoves[pokemon.item];
			if (!moves) return BattleActions.prototype.getZMove.call(this, move, pokemon, skipChecks);
			const slot = pokemon.getMoveData(move);
			if (!skipChecks && (pokemon.side.zMoveUsed || slot?.pp === 0)) return;
			if (slot) return moves[pokemon.moveSlots.indexOf(slot)];
			if (moves.slice(pokemon.moveSlots.length).includes(move.name)) return move.name;
		},
		getActiveZMove(move, pokemon) {
			if (move.id === 'mirrorbeam' && pokemon.hasAbility('reflector')) move = {...move, type: pokemon.baseSpecies.types[0]};
			if (interceptiumMoves[pokemon.item]) {
				const name = this.getZMove(move, pokemon, true);
				if (name) {
					const zMove = this.dex.getActiveMove(name);
					zMove.isZ = pokemon.item;
					zMove.isZOrMaxPowered = true;
					return zMove;
				}
			}
			return BattleActions.prototype.getActiveZMove.call(this, move, pokemon);
		},
		canMegaEvo(pokemon) {
			const item = pokemon.getItem();
			if (pokemon.baseSpecies.id === 'rayquaza' && pokemon.baseMoves.includes(toID('dragonascent')) && !item.zMove) {
				return 'Rayquaza-Mega';
			}
			if (item.id === 'urshifiterapidstrike' || item.id === 'urshifite') {
				return item.megaStone?.[pokemon.baseSpecies.name] || null;
			}
			return BattleActions.prototype.canMegaEvo.call(this, pokemon);
		},
		runMove(move, pokemon, targetLoc, options) {
			BattleActions.prototype.runMove.call(this, move, pokemon, targetLoc, options);
			if (pokemon.status === 'ptr' && !options?.externalMove && pokemon.moveThisTurnResult === false &&
				!pokemon.moveThisTurn && pokemon.statusState.drainTurn !== this.battle.turn) {
				this.battle.singleEvent('MoveAborted', pokemon.getStatus(), pokemon.statusState, pokemon, null, this.dex.getActiveMove(move));
			}
		},
		modifyDamage(baseDamage: number, pokemon: Pokemon, target: Pokemon, move: ActiveMove, suppressMessages = false) {
			const tr = this.battle.trunc;
			if (!move.type) move.type = '???';
			const type = move.type;

			baseDamage += 2;

			if (move.spreadHit && !(pokemon.species.id === 'entei' && pokemon.hasItem('enteicrest') && move.type === 'Fire')) {
				// multi-target modifier (doubles only)
				const spreadModifier = this.battle.field.isBattlefield('chessboardfield') && pokemon.speciesState.piece === 'knight' &&
					move.target === 'allAdjacentFoes' ? 1.25 : this.battle.gameType === 'freeforall' ? 0.5 : 0.75;
				this.battle.debug(`Spread modifier: ${spreadModifier}`);
				baseDamage = this.battle.modify(baseDamage, spreadModifier);
			} else if (move.multihitType === 'parentalbond' && move.hit > 1) {
				// Parental Bond modifier
				const bondModifier = this.battle.gen > 6 ? 0.25 : 0.5;
				this.battle.debug(`Parental Bond modifier: ${bondModifier}`);
				baseDamage = this.battle.modify(baseDamage, bondModifier);
			}

			// weather modifier
			let weather = '';
			if (pokemon.species.id === 'sunflora' && pokemon.hasItem('sunfloracrest')) weather = 'sunnyday';
			else if (pokemon.alliesAndSelf().some(ally => ally.species.id === 'raikou' && ally.hasItem('raikoucrest'))) weather = 'raindance';
			if (weather && (move.type === 'Water' || move.type === 'Fire')) {
				const boost = (weather === 'raindance') === (move.type === 'Water') || move.id === 'hydrosteam';
				baseDamage = this.battle.modify(baseDamage, boost ? 1.5 : 0.5);
			} else {
				baseDamage = this.battle.runEvent('WeatherModifyDamage', pokemon, target, move, baseDamage);
			}

			// crit - not a modifier
			const isCrit = target.getMoveHitData(move).crit;
			if (isCrit && !(this.battle.field.getBattlefield().amuletBlocksCrit &&
				target.alliesAndSelf().some(ally => ally.hasItem('amuletcoin')))) {
				baseDamage = tr(baseDamage * (move.critModifier || (this.battle.gen >= 6 ? 1.5 : 2)));
			}

			const field = this.battle.field.getBattlefield();
			baseDamage = field.damageRoll?.call(this.battle, baseDamage) ?? this.battle.randomizer(baseDamage);

			// STAB
			// The "???" type never gets STAB
			// Not even if you Roost in Gen 4 and somehow manage to use
			// Struggle in the same turn.
			// (On second thought, it might be easier to get a MissingNo.)
			if (type !== '???') {
				let stab: number | [number, number] = 1;

				const marked = type === 'Ground' && pokemon.volatiles['desertsmark'] && !move.forceSTAB;
				const isSTAB = !marked && (move.forceSTAB || pokemon.hasType(type) || pokemon.getTypes(false, true).includes(type));
				if (isSTAB) {
					stab = 1.5;
				}

				// The Stellar tera type makes this incredibly confusing
				// If the move's type does not match one of the user's base types,
				// the Stellar tera type applies a one-time 1.2x damage boost for that type.
				//
				// If the move's type does match one of the user's base types,
				// then the Stellar tera type applies a one-time 2x STAB boost for that type,
				// and then goes back to using the regular 1.5x STAB boost for those types.
				if (pokemon.terastallized === 'Stellar') {
					if (!pokemon.stellarBoostedTypes.includes(type) || move.stellarBoosted) {
						stab = isSTAB ? 2 : [4915, 4096];
						move.stellarBoosted = true;
						if (pokemon.species.name !== 'Terapagos-Stellar') {
							pokemon.stellarBoostedTypes.push(type);
						}
					}
				} else {
					if (pokemon.terastallized === type) {
						if (marked) stab = 1.5;
						else if (pokemon.getTypes(false, true).includes(type)) stab = 2;
					}
					if (!marked || pokemon.terastallized === type) stab = this.battle.runEvent('ModifySTAB', pokemon, target, move, stab);
				}

				baseDamage = this.battle.modify(baseDamage, stab);
			}

			// types
			let typeMod = target.runEffectiveness(move);
			typeMod = this.battle.clampIntRange(typeMod, -6, 6);
			target.getMoveHitData(move).typeMod = typeMod;
			if (typeMod > 0) {
				if (!suppressMessages) this.battle.add('-supereffective', target);

				for (let i = 0; i < typeMod; i++) {
					baseDamage *= 2;
				}
			}
			if (typeMod < 0) {
				if (!suppressMessages) this.battle.add('-resisted', target);

				for (let i = 0; i > typeMod; i--) {
					baseDamage = tr(baseDamage / 2);
				}
			}

			if (isCrit && !suppressMessages) this.battle.add('-crit', target);

			if (pokemon.status === 'brn' && move.category === 'Physical' && !pokemon.hasAbility('guts') && !(pokemon.species.id === 'suicune' && pokemon.hasItem('suicunecrest'))) {
				if (this.battle.gen < 6 || move.id !== 'facade') {
					baseDamage = this.battle.modify(baseDamage, 0.5);
				}
			}

			// Generation 5, but nothing later, sets damage to 1 before the final damage modifiers
			if (this.battle.gen === 5 && !baseDamage) baseDamage = 1;

			// Final modifier. Modifiers that modify damage after min damage check, such as Life Orb.
			baseDamage = this.battle.runEvent('ModifyDamage', pokemon, target, move, baseDamage);

			if (target.getMoveHitData(move).bypassProtect) {
				baseDamage = this.battle.modify(baseDamage, 0.25);
				this.battle.add('-zbroken', target);
			}

			// Generation 6-7 moves the check for minimum 1 damage after the final modifier...
			if (this.battle.gen !== 5 && !baseDamage) return 1;

			// ...but 16-bit truncation happens even later, and can truncate to 0
			return tr(baseDamage, 16);
		},
	}
};
