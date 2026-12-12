import { Battle } from '../../../sim/battle';
import { Pokemon } from '../../../sim/pokemon';
import { Field } from '../../../sim/field';
import { BattleActions } from '../../../sim/battle-actions';

import { ModMoves } from './moves';
import { ModItems } from './items';
import { ModConditions } from './conditions';

import type { ItemData } from '../../../sim/dex-items';
import type { AbilityData } from '../../../sim/dex-abilities';
import type { ConditionData } from '../../../sim/dex-conditions';
import type { MoveData, SecondaryEffect } from '../../../sim/dex-moves';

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
				if (move.type === type) return this.chainModify(0.5);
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

const rejuvFieldMoves = Object.entries(ModMoves).filter(([, move]) =>
	move.condition?.effectType === 'Battlefield' || move.condition?.effectType === 'Terrain'
);
const terrainDexes = new WeakMap<ModdedDex, ModdedDex>();

export const RejuvTerrains: import('../../../sim/dex-formats').FormatData = {
	effectType: 'Rule',
	name: 'Rejuv Terrains',
	desc: "Makes Rejuvenation battlefields, terrains, and field seeds available in this format.",
	onBegin() {
		this.add('rule', 'Rejuv Terrains: Rejuvenation battlefields and terrains are enabled');
	},
	onValidateRule() {
		const {dex, ruleTable} = this;
		if (dex.currentMod === 'gen9rejuvenation') return;
		let fieldDex = terrainDexes.get(dex);
		if (!fieldDex) {
			fieldDex = new dex.ModdedDex(dex.isBase ? 'gen9' : dex.currentMod);
			fieldDex.parentMod = dex.currentMod;
			fieldDex.gen = dex.gen;
			const data = fieldDex.dataCache = {
				...dex.data, Moves: {...dex.data.Moves}, Conditions: {...dex.data.Conditions},
				Abilities: {...dex.data.Abilities}, Items: {...dex.data.Items}, Scripts: {...dex.data.Scripts},
			};
			for (const [id, move] of rejuvFieldMoves) {
				data.Moves[id] = dex.deepClone('inherit' in move ? {...dex.mod('gen9').data.Moves[id], ...move} : move);
			}
			data.Conditions.rainbowterrain = dex.deepClone(ModConditions.rainbowterrain);
			data.Conditions.ptr = dex.deepClone(ModConditions.ptr);
			data.Conditions.shadowsky ??= dex.deepClone(ModConditions.shadowsky);
			for (const id of ['elementalseed', 'magicalseed', 'syntheticseed', 'telluricseed', 'amplifieldrock'] as const) {
				const item = ModItems[id];
				if ('name' in item) data.Items[id] = dex.deepClone(item);
			}
			const field = Scripts.field!;
			data.Scripts.field = {
				...dex.data.Scripts.field, setBattlefield: field.setBattlefield, clearBattlefield: field.clearBattlefield,
				setTerrain: field.setTerrain, setWeather: field.setWeather, clearWeather: field.clearWeather,
			};
			const host = dex.data.Scripts;
			data.Scripts.add ||= Scripts.add;
			data.Scripts.getActionSpeed = function (this: Battle, action: AnyObject) {
				(host.getActionSpeed || Battle.prototype.getActionSpeed).call(this, action);
				if (action.choice === 'switch') action.order = this.field.getBattlefield().switchOrder ?? action.order;
			};
			data.Scripts.checkMoveBypassesProtect = function (this: Battle, move: ActiveMove, attacker: Pokemon, defender: Pokemon, blockStatus = true) {
				blockStatus ||= !!this.field.getBattlefield().statusShields?.includes(this.effect.id);
				return (host.checkMoveBypassesProtect || Battle.prototype.checkMoveBypassesProtect).call(this, move, attacker, defender, blockStatus);
			};
			data.Scripts.pokemon = {
				...host.pokemon,
				isGrounded(this: Pokemon, negateImmunity = false) {
					const abilities = this.battle.field.getBattlefield().floatingAbilities;
					if (abilities && this.hasAbility(abilities)) return Scripts.pokemon!.isGrounded!.call(this, negateImmunity);
					return (host.pokemon?.isGrounded || Pokemon.prototype.isGrounded).call(this, negateImmunity);
				},
			};
			data.Scripts.randomizer = function (this: Battle, damage: number) {
				return this.field.getBattlefield().damageRoll?.call(this, damage) ?? (host.randomizer || Battle.prototype.randomizer).call(this, damage);
			};
			data.Scripts.actions = {
				...host.actions,
				modifyDamage(this: BattleActions, damage: number, source: Pokemon, target: Pokemon, move: ActiveMove, suppressMessages = false) {
					if (this.battle.field.getBattlefield().amuletBlocksCrit && target.alliesAndSelf().some(ally => ally.hasItem('amuletcoin'))) {
						move = {...move, critModifier: 1};
					}
					return (host.actions?.modifyDamage || BattleActions.prototype.modifyDamage).call(this, damage, source, target, move, suppressMessages);
				},
			};
			Scripts.init!.call(fieldDex);
			terrainDexes.set(dex, fieldDex);
		}
		ruleTable.dex = fieldDex;
	},
};

export const RandomTerrain: import('../../../sim/dex-formats').FormatData = {
	effectType: 'Rule',
	name: 'Random Terrain',
	desc: "Starts the battle on a randomly chosen Rejuvenation battlefield or terrain.",
	ruleset: ['Rejuv Terrains'],
	onValidateRule() {
		if (this.dex.currentMod !== 'gen9rejuvenation' && !this.ruleTable.has('rejuvterrains')) {
			throw new Error('Random Terrain requires Rejuv Terrains in this mod.');
		}
	},
	onBattleStart() {
		const id = this.sample([...rejuvFieldMoves.map(([id]) => id), 'rainbowterrain']);
		const source = this.sample(this.sides).pokemon[0];
		const rule = this.dex.formats.get('randomterrain');
		if (this.dex.conditions.get(id).effectType === 'Battlefield') {
			this.field.setBattlefield(id, source, rule);
		} else {
			this.field.setTerrain(id, source, rule);
			this.field.terrainState.duration ||= 5;
		}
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
			this.modData('Rulesets', 'obtainableformes').onChangeSet = function (set: PokemonSet) {
				if (set.species === 'Silvally-Unknown' && !set.teraType) set.teraType = 'Normal';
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
			if (condition.seed && this.data.Items[condition.seed.item] && !this.data.Items[condition.seed.item].onUseItem) {
				const item = this.modData('Items', condition.seed.item);
				item.onStart = function (this: Battle, pokemon: Pokemon) {
					const active = this.field.battlefield ? this.field.getBattlefield() : this.dex.conditions.get(this.field.effectiveTerrain(pokemon));
					if (!pokemon.ignoringItem() && active.seed?.item === pokemon.item) pokemon.useItem();
				};
				item.onBattlefieldChange = function (this: Battle, pokemon: Pokemon) {
					if (this.field.battlefield && !pokemon.ignoringItem() && this.field.getBattlefield().seed?.item === pokemon.item) pokemon.useItem();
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
					this.battle.add('-fieldstart', 'move: ' + this.getBattlefield().name);
					this.battle.eachEvent('BattlefieldChange');
					break;
				}
				previous = previous.state.previous;
			}
			return true;
		},
		setWeather(this: Field, status, source, sourceEffect) {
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
		effectiveTerrain(this: Field, target) {
			target ||= this.battle.event?.target;
			if (target instanceof Pokemon && target.alliesAndSelf().some(p => p.species.id === 'raikou' && p.hasItem('raikoucrest'))) {
				return this.battle.runEvent('TryTerrain', target) ? 'electricterrain' as ID : '';
			}
			return Field.prototype.effectiveTerrain.call(this, target);
		},
	},
	pokemon: {
		getSwitchRequestData(forAlly) {
			const entry = Pokemon.prototype.getSwitchRequestData.call(this, forAlly);
			const reflector = this.ability === 'reflector' ? this.abilityState : this.volatiles['ability:reflector'];
			return {
				...entry,
				mirrorBeamTypes: reflector && this.hasAbility('reflector') ? [...(reflector.types || []), this.baseSpecies.types[0]] : undefined,
				happiness: this.species.id === 'luvdisc' && this.item === 'luvdisccrest' ? this.happiness : undefined,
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
		if (item === 'ironball') return true;
		// If a Fire/Flying type uses Burn Up and Roost, it becomes ???/Flying-type, but it's still grounded.
		if (!negateImmunity && this.hasType('Flying') && !(this.hasType('???') && 'roost' in this.volatiles)) return false;
		if (this.hasAbility(['levitate', 'solaridol', 'lunaridol', 'gravitycontrol']) && !this.battle.suppressingAbility(this)) return null;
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
			if (item.id === 'urshifiterapidstrike' || item.id === 'urshifite') {
				return item.megaStone?.[pokemon.baseSpecies.name] || null;
			}
			return BattleActions.prototype.canMegaEvo.call(this, pokemon);
		},
		runMove(
			moveOrMoveName: Move | string, pokemon: Pokemon, targetLoc: number,
			options?: {
				sourceEffect?: Effect | null, zMove?: string, externalMove?: boolean,
				maxMove?: string, originalTarget?: Pokemon,
			}
		) {
			pokemon.activeMoveActions++;
			const zMove = options?.zMove;
			const maxMove = options?.maxMove;
			const externalMove = options?.externalMove;
			const originalTarget = options?.originalTarget;
			let sourceEffect = options?.sourceEffect;
			let target = this.battle.getTarget(pokemon, maxMove || zMove || moveOrMoveName, targetLoc, originalTarget);
			let baseMove = this.dex.getActiveMove(moveOrMoveName);
			const priority = baseMove.priority;
			const pranksterBoosted = baseMove.pranksterBoosted;
			if (baseMove.id !== 'struggle' && !zMove && !maxMove && !externalMove) {
				const changedMove = this.battle.runEvent('OverrideAction', pokemon, target, baseMove);
				if (changedMove && changedMove !== true) {
					baseMove = this.dex.getActiveMove(changedMove);
					baseMove.priority = priority;
					if (pranksterBoosted) baseMove.pranksterBoosted = pranksterBoosted;
					target = this.battle.getRandomTarget(pokemon, baseMove);
				}
			}
			let move = baseMove;
			if (zMove) {
				move = this.getActiveZMove(baseMove, pokemon);
			} else if (maxMove) {
				move = this.getActiveMaxMove(baseMove, pokemon);
			}

			move.isExternal = externalMove;

			this.battle.setActiveMove(move, pokemon, target);

			/* if (pokemon.moveThisTurn) {
				// THIS IS PURELY A SANITY CHECK
				// DO NOT TAKE ADVANTAGE OF THIS TO PREVENT A POKEMON FROM MOVING;
				// USE this.queue.cancelMove INSTEAD
				this.battle.debug(`${pokemon.id} INCONSISTENT STATE, ALREADY MOVED: ${pokemon.moveThisTurn}`);
				this.battle.clearActiveMove(true);
				return;
			} */
			const willTryMove = this.battle.runEvent('BeforeMove', pokemon, target, move);
			if (!willTryMove) {
				this.battle.runEvent('MoveAborted', pokemon, target, move);
				this.battle.clearActiveMove(true);
				// The event 'BeforeMove' could have returned false or null
				// false indicates that this counts as a move failing for the purpose of calculating Stomping Tantrum's base power
				// null indicates the opposite, as the Pokemon didn't have an option to choose anything
				pokemon.moveThisTurnResult = willTryMove;
				return;
			}

			// Used exclusively for a hint later
			if (move.flags['cantusetwice'] && pokemon.lastMove?.id === move.id) {
				pokemon.addVolatile(move.id);
			}

			if (move.beforeMoveCallback) {
				if (move.beforeMoveCallback.call(this.battle, pokemon, target, move)) {
					this.battle.singleEvent('MoveAborted', pokemon.getStatus(), pokemon.statusState, pokemon, target, move);
					this.battle.clearActiveMove(true);
					pokemon.moveThisTurnResult = false;
					return;
				}
			}
			pokemon.lastDamage = 0;
			let lockedMove;
			if (!externalMove) {
				lockedMove = this.battle.runEvent('LockMove', pokemon);
				if (lockedMove === true) lockedMove = false;
				if (!lockedMove) {
					if (!pokemon.deductPP(baseMove, null, target) && move.id !== 'struggle' &&
						!(zMove && baseMove.id === move.id && interceptiumMoves[pokemon.item]?.includes(move.name))) {
						this.battle.add('cant', pokemon, 'nopp', move);
						this.battle.singleEvent('MoveAborted', pokemon.getStatus(), pokemon.statusState, pokemon, target, move);
						this.battle.clearActiveMove(true);
						pokemon.moveThisTurnResult = false;
						return;
					}
				} else {
					sourceEffect = this.dex.conditions.get('lockedmove');
				}
				pokemon.moveUsed(move, targetLoc);
			}

			// Dancer Petal Dance hack
			// TODO: implement properly
			const noLock = externalMove && !pokemon.volatiles['lockedmove'];

			if (zMove) {
				if (pokemon.illusion) {
					this.battle.singleEvent('End', this.dex.abilities.get('Illusion'), pokemon.abilityState, pokemon);
				}
				this.battle.add('-zpower', pokemon);
				pokemon.side.zMoveUsed = true;
			}

			const oldActiveMove = move;

			const moveDidSomething = this.useMove(baseMove, pokemon, { target, sourceEffect, zMove, maxMove });
			this.battle.lastSuccessfulMoveThisTurn = moveDidSomething ? this.battle.activeMove && this.battle.activeMove.id : null;
			if (this.battle.activeMove) move = this.battle.activeMove;
			this.battle.singleEvent('AfterMove', move, null, pokemon, target, move);
			this.battle.runEvent('AfterMove', pokemon, target, move);
			if (move.flags['cantusetwice'] && pokemon.removeVolatile(move.id)) {
				this.battle.add('-hint', `Some effects can force a Pokemon to use ${move.name} again in a row.`);
			}

			// TODO: Refactor to use BattleQueue#prioritizeAction in onAnyAfterMove handlers
			// Dancer's activation order is completely different from any other event, so it's handled separately
			if (move.flags['dance'] && moveDidSomething && !move.isExternal) {
				const dancers = [];
				for (const currentPoke of this.battle.getAllActive()) {
					if (pokemon === currentPoke) continue;
					if (currentPoke.hasAbility('dancer') && !currentPoke.isSemiInvulnerable()) {
						dancers.push(currentPoke);
					}
				}
				// Dancer activates in order of lowest speed stat to highest
				// Note that the speed stat used is after any volatile replacements like Speed Swap,
				// but before any multipliers like Agility or Choice Scarf
				// Ties go to whichever Pokemon has had the ability for the least amount of time
				dancers.sort(
					(a, b) => -(b.storedStats['spe'] - a.storedStats['spe']) || b.abilityState.effectOrder - a.abilityState.effectOrder
				);
				const targetOf1stDance = this.battle.activeTarget!;
				for (const dancer of dancers) {
					if (this.battle.resolveFaints()) break;
					if (dancer.fainted) continue;
					this.battle.add('-activate', dancer, 'ability: Dancer');
					const dancersTarget = !targetOf1stDance.isAlly(dancer) && pokemon.isAlly(dancer) ?
						targetOf1stDance :
						pokemon;
					const dancersTargetLoc = dancer.getLocOf(dancersTarget);
					this.runMove(move.id, dancer, dancersTargetLoc, { sourceEffect: this.dex.abilities.get('dancer'), externalMove: true });
					dancer.boostBy({spa: 1, spe: 1});
				}
			}
			if (noLock && pokemon.volatiles['lockedmove']) delete pokemon.volatiles['lockedmove'];
			this.battle.resolveFaints();
			this.battle.checkWin();

			if (this.battle.gen <= 4) {
				// In gen 4, the outermost move is considered the last move for Copycat
				this.battle.activeMove = oldActiveMove;
			}
		},
		modifyDamage(baseDamage: number, pokemon: Pokemon, target: Pokemon, move: ActiveMove, suppressMessages = false) {
			const tr = this.battle.trunc;
			if (!move.type) move.type = '???';
			const type = move.type;

			baseDamage += 2;

			if (move.spreadHit && !(pokemon.species.id === 'entei' && pokemon.hasItem('enteicrest') && move.type === 'Fire')) {
				// multi-target modifier (doubles only)
				const spreadModifier = this.battle.gameType === 'freeforall' ? 0.5 : 0.75;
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
