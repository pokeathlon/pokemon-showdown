import { Abilities as BaseAbilities } from '../../abilities';
import { fieldMoves } from './scripts';
const {Dex} = require('../../../sim/dex');


const silvabilities: {[k: string]: string} = {
	"Normal": "scrappy",
	"Grass": "flowerveil",
	"Fire": "moxie",
	"Water": "marvelscale",
	"Fighting": "defiant",
	"Flying": "galewings",
	"Poison": "regenerator",
	"Electric": "download",
	"Bug": "tintedlens",
	"Ground": "sheerforce",
	"Rock": "purifyingsalt",
	"Steel": "heatproof",
	"Ice": "gorillatactics",
	"Psychic": "magicbounce",
	"Dark": "protean",
	"Ghost": "mummy",
	"Fairy": "unaware",
	"Dragon": "multiscale",
	"???": "beastboost",
};

export const ModAbilities: import('../../../sim/dex-abilities').ModdedAbilityDataTable = {
	quarkdrive: {
		inherit: true,
		onBattlefieldChange(pokemon) {
			this.singleEvent('TerrainChange', this.effect, this.effectState, pokemon);
		},
		onTerrainChange(pokemon, source, effect) {
			if (this.field.isBattlefield('glitchfield')) pokemon.addVolatile('quarkdrive');
			else BaseAbilities.quarkdrive.onTerrainChange!.call(this, pokemon, source, effect);
		},
	},
	costar: {
		inherit: true,
		onStart(pokemon) {
			BaseAbilities.costar.onStart!.call(this, pokemon);
			if (pokemon.allies().length && this.field.isBattlefield('bigtoparenafield')) this.boost({atk: 1, spa: 1}, pokemon);
		},
	},
	prismarmor: {
		inherit: true,
		onSourceModifyDamage(damage, source, target, move) {
			if (this.field.isBattlefield(['rainbowfield', 'darkcrystalcavernfield']) || target.getMoveHitData(move).typeMod > 0) {
				return this.chainModify(0.75);
			}
		},
	},
	battery: {
		inherit: true,
		onAllyBasePower(basePower, attacker, defender, move) {
			if (attacker === this.effectState.target || move.category !== 'Special') return;
			return this.chainModify(!this.field.battlefield && this.field.isTerrain('electricterrain') ? 1.5 : [5325, 4096]);
		},
	},
	toxicchain: {
		inherit: true,
		onSourceDamagingHit(damage, target, source, move) {
			if (!this.field.isBattlefield(['corrosivefield', 'corrosivemistfield']) || !target.hasType(['Poison', 'Steel'])) {
				return BaseAbilities.toxicchain.onSourceDamagingHit!.call(this, damage, target, source, move);
			}
			if (!target.status && !target.hasAbility('shielddust') && !target.hasItem('covertcloak') && this.randomChance(3, 10)) {
				target.setStatus('tox', source, this.effect, true);
			}
		},
	},
	firemane: {
		inherit: true,
		onModifyAtk(stat, attacker, defender, move) {
			if (move.type === 'Fire') return this.chainModify(this.field.isBattlefield(['volcanicfield', 'volcanictopfield']) ? 2 : 1.5);
		},
		onModifySpA(stat, attacker, defender, move) {
			if (move.type === 'Fire') return this.chainModify(this.field.isBattlefield(['volcanicfield', 'volcanictopfield']) ? 2 : 1.5);
		},
	},
	dragonize: {
		inherit: true,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify(this.field.isBattlefield('dragonsdenfield') ? 1.5 : [4915, 4096]);
		},
	},
	rockypayload: {
		inherit: true,
		onModifyAtk(stat, attacker, defender, move) {
			if (move.type === 'Rock') return this.chainModify(this.field.isBattlefield(['rockyfield', 'volcanictopfield']) ? 2 : 1.5);
		},
		onModifySpA(stat, attacker, defender, move) {
			if (move.type === 'Rock') return this.chainModify(this.field.isBattlefield(['rockyfield', 'volcanictopfield']) ? 2 : 1.5);
		},
	},
	dragonsmaw: {
		inherit: true,
		onModifyAtk(stat, attacker, defender, move) {
			if (move.type === 'Dragon') return this.chainModify(this.field.isBattlefield('dragonsdenfield') ? 2 : 1.5);
		},
		onModifySpA(stat, attacker, defender, move) {
			if (move.type === 'Dragon') return this.chainModify(this.field.isBattlefield('dragonsdenfield') ? 2 : 1.5);
		},
	},
	mimicry: {
		inherit: true,
		onBattlefieldChange(pokemon) {
			this.singleEvent('TerrainChange', this.effect, this.effectState, pokemon);
		},
		onTerrainChange(pokemon) {
			const field = this.field.terrain || this.field.battlefield;
			let type = fieldMoves[field]?.[1];
			if (field === 'crystalcavernfield') {
				const state = this.field.battlefieldState;
				type = state.crystalTypes[state.crystalIndex];
			} else if (field === 'newworldfield') {
				type = this.sample(this.dex.types.names().filter(type => !['Shadow', 'Stellar'].includes(type)));
			}
			const types = type ? [type] : pokemon.baseSpecies.types;
			const addedType = pokemon.addedType;
			if (pokemon.getTypes(true).join() === types.join() || !pokemon.setType(types)) return;
			if (field === 'crystalcavernfield') {
				const state = this.field.battlefieldState;
				state.crystalIndex = (state.crystalIndex + 1) % state.crystalTypes.length;
			}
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
	},
	flowergift: {
		onStart(pokemon) {
			this.singleEvent('Update', this.effect, this.effectState, pokemon);
		},
		onWeatherChange(pokemon) {
			this.singleEvent('Update', this.effect, this.effectState, pokemon);
		},
		onBattlefieldChange(pokemon) {
			this.singleEvent('Update', this.effect, this.effectState, pokemon);
		},
		onUpdate(pokemon) {
			if (!pokemon.hp || !pokemon.isActive || pokemon.transformed || pokemon.baseSpecies.baseSpecies !== 'Cherrim') return;
			const sunny = ['sunnyday', 'desolateland'].includes(pokemon.effectiveWeather()) ||
				this.field.isBattlefield(['bewitchedwoodsfield', 'flowergardenfield']) || pokemon.hasItem('cherrimcrest');
			const forme = sunny ? 'Cherrim-Sunshine' : 'Cherrim';
			if (pokemon.species.name !== forme) pokemon.formeChange(forme, this.effect, false, '0', '[msg]');
		},
		onAllyModifyAtkPriority: 3,
		onAllyModifyAtk(atk, pokemon) {
			if (this.effectState.target.baseSpecies.baseSpecies !== 'Cherrim') return;
			if (['sunnyday', 'desolateland'].includes(pokemon.effectiveWeather()) || this.field.isBattlefield(['bewitchedwoodsfield', 'flowergardenfield']) || this.effectState.target.hasItem('cherrimcrest')) {
				return this.chainModify(1.5);
			}
		},
		onAllyModifySpDPriority: 4,
		onAllyModifySpD(spd, pokemon) {
			if (this.effectState.target.baseSpecies.baseSpecies !== 'Cherrim') return;
			if (['sunnyday', 'desolateland'].includes(pokemon.effectiveWeather()) || this.field.isBattlefield(['bewitchedwoodsfield', 'flowergardenfield']) || this.effectState.target.hasItem('cherrimcrest')) {
				return this.chainModify(1.5);
			}
		},
		onAllyModifyDef(def) {
			const holder = this.effectState.target;
			if (holder.species.baseSpecies === 'Cherrim' && holder.hasItem('cherrimcrest')) return this.chainModify(1.5);
		},
		onAllyModifySpA(spa) {
			const holder = this.effectState.target;
			if (holder.species.baseSpecies === 'Cherrim' && holder.hasItem('cherrimcrest')) return this.chainModify(1.5);
		},
		flags: {failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, breakable: 1},
		name: "Flower Gift",
		rating: 1,
		num: 122,
	},
	// Terrain interactions
	quickfeet: {
		inherit: true,
		onModifySpe(spe, pokemon) {
			if (pokemon.status ||(!this.field.battlefield && this.field.isTerrain('electricterrain'))) {
				return this.chainModify(1.5);
			}
		},
	},
	galvanize: {
		inherit: true,
		onBasePowerPriority: 23,
		onBasePower(basePower, pokemon, target, move) {
			if (this.field.isTerrain('electricterrain') || this.field.isBattlefield(['factoryfield', 'shortcircuitfield'])) return this.chainModify(1.5);
			if (move.typeChangerBoosted === this.effect) return this.chainModify([4915, 4096]);
		},
	},
	plus: {
		inherit: true,
		onModifySpA(spa, pokemon) {
			if (this.field.isTerrain('electricterrain') || this.field.isBattlefield('shortcircuitfield')) return this.chainModify(1.5);
			if (pokemon.alliesAndSelf().some(ally => ally.species.id === 'plusle' && ally.hasItem('pluslecrest'))) return this.chainModify(1.5);
			for (const allyActive of pokemon.allies()) {
				if (allyActive.hasAbility(['minus', 'plus'])) {
					return this.chainModify(1.5);
				}
			}
		},
	},
	minus: {
		inherit: true,
		onModifySpA(spa, pokemon) {
			if (this.field.isTerrain('electricterrain') || this.field.isBattlefield('shortcircuitfield')) return this.chainModify(1.5);
			if (pokemon.alliesAndSelf().some(ally => ally.species.id === 'minun' && ally.hasItem('minuncrest'))) return this.chainModify(1.5);
			for (const allyActive of pokemon.allies()) {
				if (allyActive.hasAbility(['minus', 'plus'])) {
					return this.chainModify(1.5);
				}
			}
		},
	},
	comatose: {
		inherit: true,
		onStart(pokemon) {
			if (!(!this.field.battlefield && this.field.isTerrain('electricterrain'))) this.add('-ability', pokemon, 'Comatose');
		},
		onSetStatus(status, target, source, effect) {
			if ((!this.field.battlefield && this.field.isTerrain('electricterrain'))) return;
			if ((effect as Move)?.status) {
				this.add('-immune', target, '[from] ability: Comatose');
			}
			return false;
		},
	},
	gulpmissile: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			if (!source.hp || !source.isActive || target.isSemiInvulnerable()) return;
			if (['cramorantgulping', 'cramorantgorging'].includes(target.species.id)) {
				if (this.field.isBattlefield('underwaterfield')) {
					var typeMod = this.clampIntRange(target.runEffectiveness(this.dex.getActiveMove('bubblebeam')), -6, 6);
					this.damage(target.maxhp * Math.pow(2, typeMod) / 8);
				} else {
					this.damage(source.baseMaxhp / 4, source, target);
				}
				if (target.species.id === 'cramorantgulping') {
					this.boost({def: -1}, source, target, null, true);
				} else {
					source.trySetStatus('par', target, move);
				}
				target.formeChange('cramorant', move);
			}
		},
		// The Dive part of this mechanic is implemented in Dive's `onTryMove` in moves.ts
		onSourceTryPrimaryHit(target, source, effect) {
			if (effect?.id === 'surf' && source.hasAbility('gulpmissile') && source.species.name === 'Cramorant') {
				var forme = source.hp <= source.maxhp / 2 ? 'cramorantgorging' : 'cramorantgulping';
				if ((!this.field.battlefield && this.field.isTerrain('electricterrain')) || this.field.isBattlefield(['factoryfield', 'shortcircuitfield'])) forme = 'cramorantgorging';
				if (this.field.isBattlefield(['watersurfacefield','underwaterfield','swampfield'])) forme = 'cramorantgulping';
				source.formeChange(forme, effect);
			}
		},
	},
	slowstart: {
		inherit: true,
		condition: {
			duration: 5,
			onResidualOrder: 28,
			onResidualSubOrder: 2,
			onStart(target) {
				if (this.field.isBattlefield('deepearthfield')) return;
				this.add('-start', target, 'ability: Slow Start');
			},
			onResidual(pokemon) {
				if (!pokemon.activeTurns && this.effectState.duration) {
					this.effectState.duration += 1;
				}
				if ((!this.field.battlefield && this.field.isTerrain('electricterrain')) && this.effectState.duration) {
					this.effectState.duration -= 1;
				}
			},
			onModifyAtkPriority: 5,
			onModifyAtk(atk, pokemon) {
				if (this.field.isBattlefield('deepearthfield')) return;
				return this.chainModify(0.5);
			},
			onModifySpe(spe, pokemon) {
				if (this.field.isBattlefield('deepearthfield')) return;
				return this.chainModify(0.5);
			},
			onEnd(target) {
				this.add('-end', target, 'Slow Start');
			},
		},
	},
	static: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			if (this.checkMoveMakesContact(move, source, target)) {
				if (((!this.field.battlefield && this.field.isTerrain('electricterrain')) || this.field.isBattlefield('shortcircuitfield'))? this.randomChance(6, 10) : this.randomChance(3, 10)) {
					source.trySetStatus('par', target);
				}
			}
		},
	},
	teravolt: {
		inherit: true,
		onModifyMove(move) {
			move.ignoreAbility = true;
			if (move.type === 'Electric' && (!this.field.battlefield && this.field.isTerrain('electricterrain'))) move.ignoreImmunity = {'Electric': true};
		},
	},
	transistor: {
		inherit: true,
		onSourceModifyDamage(damage, source, target, move) {
			if ((!this.field.battlefield && this.field.isTerrain('electricterrain')) && move.type === 'Ground') {
				this.debug('Transistor weaken');
				return this.chainModify(0.5);
			}
		},
	},
	chlorophyll: {
		inherit: true,
		onModifySpe(spe, pokemon) {
			if (['sunnyday', 'desolateland'].includes(pokemon.effectiveWeather()) ||
				(pokemon.species.id === 'leafeon' && pokemon.hasItem('leafeoncrest'))) return this.chainModify(2);
		},
	},
	leafguard: {
		inherit: true,
		onSetStatus(status, target, source, effect) {
			if ((target.species.id === 'leafeon' && target.hasItem('leafeoncrest')) || ['sunnyday', 'desolateland'].includes(target.effectiveWeather()) || this.field.isTerrain('grassyterrain') || this.field.isBattlefield('forestfield') || (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth >= 2)) {
				if ((effect as Move)?.status) {
					this.add('-immune', target, '[from] ability: Leaf Guard');
				}
				return false;
			}
		},
		onTryAddVolatile(status, target) {
			if (status.id !== 'yawn') return;
			if ((target.species.id === 'leafeon' && target.hasItem('leafeoncrest')) || ['sunnyday', 'desolateland'].includes(target.effectiveWeather()) || this.field.isTerrain('grassyterrain') || this.field.isBattlefield('forestfield') || (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth >= 2)) {
				this.add('-immune', target, '[from] ability: Leaf Guard');
				return null;
			}
		},
	},
	cottondown: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			let activated = false;
			for (const pokemon of this.getAllActive()) {
				if (pokemon === target || pokemon.fainted) continue;
				if (!activated) {
					this.add('-ability', target, 'Cotton Down');
					activated = true;
				}
				if ((!this.field.battlefield && this.field.isTerrain('grassyterrain')) || this.field.isBattlefield('bewitchedwoodsfield')) {
					this.boost({spe: -2}, pokemon, target, null, true);
				} else {
					this.boost({spe: -1}, pokemon, target, null, true);
				}
			}
		},
	},
	harvest: {
		inherit: true,
		onResidual(pokemon) {
			if (this.field.isWeather(['sunnyday', 'desolateland']) || (!this.field.battlefield && this.field.isTerrain('grassyterrain')) || (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth >= 2) || this.randomChance(1, 2)) {
				if (pokemon.hp && !pokemon.item && this.dex.items.get(pokemon.lastItem).isBerry) {
					pokemon.setItem(pokemon.lastItem);
					pokemon.lastItem = '';
					this.add('-item', pokemon, pokemon.getItem(), '[from] ability: Harvest');
				}
			}
		},
	},
	overgrow: {
		inherit: true,
		onModifyAtk(atk, attacker, defender, move) {
			if (move.type === 'Grass' && (attacker.hp <= attacker.maxhp / 3 || (!this.field.battlefield && this.field.isTerrain('grassyterrain')) || this.field.isBattlefield('forestfield') || (attacker.hp <= attacker.maxhp * 2 / 3 && (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 2) || (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth >= 3)))) {
				this.debug('Overgrow boost');
				let modifier = 1.5;
				if (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 3) modifier = 1.6;
				if (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 4) modifier = 1.8;
				if (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 5) modifier = 2;
				return this.chainModify(modifier);
			}
		},
		onModifySpA(atk, attacker, defender, move) {
			if (move.type === 'Grass' && (attacker.hp <= attacker.maxhp / 3 || (!this.field.battlefield && this.field.isTerrain('grassyterrain')) || this.field.isBattlefield('forestfield') || (attacker.hp <= attacker.maxhp * 2 / 3 && (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 2) || (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth >= 3)))) {
				this.debug('Overgrow boost');
				let modifier = 1.5;
				if (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 3) modifier = 1.6;
				if (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 4) modifier = 1.8;
				if (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 5) modifier = 2;
				return this.chainModify(modifier);
			}
		},
	},
	desolateland: {
		inherit: true,
		onStart(source) {
			this.field.setWeather('desolateland');
			if ((!this.field.battlefield && this.field.isTerrain('grassyterrain'))) this.field.setBattlefield('desertfield');
		},
	},
	marvelscale: {
		inherit: true,
		onModifyDef(def, pokemon) {
			if (pokemon.status || this.field.isTerrain('mistyterrain') || this.field.isBattlefield(['deuxfinalisfield', 'dragonsdenfield','rainbowfield','fairytalefield', 'starlightarenafield'])) {
				return this.chainModify(1.5);
			}
		},
	},
	pastelveil: {
		inherit: true,
		onAnyModifyDamage(damage, source, target, move) {
			if (this.field.isBattlefield('infernalfield')) return;
			if ((target === this.effectState.target || target.isAlly(this.effectState.target)) && (this.field.isTerrain('mistyterrain') || this.field.isBattlefield('rainbowfield')) && move.type === 'Poison') {
				this.debug('Pastel Veil weaken');
				return this.chainModify(0.5);
			}
		},
		onStart(pokemon) {
			if (this.field.isBattlefield('infernalfield')) return;
			for (const ally of pokemon.alliesAndSelf()) {
				if (['psn', 'tox'].includes(ally.status)) {
					this.add('-activate', pokemon, 'ability: Pastel Veil');
					ally.cureStatus();
				}
			}
		},
		onUpdate(pokemon) {
			if (this.field.isBattlefield('infernalfield')) return;
			if (['psn', 'tox'].includes(pokemon.status)) {
				this.add('-activate', pokemon, 'ability: Pastel Veil');
				pokemon.cureStatus();
			}
		},
		onAnySwitchIn() {
			if (this.field.isBattlefield('infernalfield')) return;
			((this.effect as any).onStart as (p: Pokemon) => void).call(this, this.effectState.target);
		},
		onSetStatus(status, target, source, effect) {
			if (this.field.isBattlefield('infernalfield')) return;
			if (!['psn', 'tox'].includes(status.id)) return;
			if ((effect as Move)?.status) {
				this.add('-immune', target, '[from] ability: Pastel Veil');
			}
			return false;
		},
		onAllySetStatus(status, target, source, effect) {
			if (this.field.isBattlefield('infernalfield')) return;
			if (!['psn', 'tox'].includes(status.id)) return;
			if ((effect as Move)?.status) {
				const effectHolder = this.effectState.target;
				this.add('-block', target, 'ability: Pastel Veil', '[of] ' + effectHolder);
			}
			return false;
		},
	},
	pixilate: {
		inherit: true,
		onModifyType(move, pokemon, target) {
			if (!this.field.isBattlefield('glitchfield')) BaseAbilities.pixilate.onModifyType!.call(this, move, pokemon, target);
		},
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.field.isTerrain('mistyterrain')? this.chainModify(1.5) : this.chainModify([4915, 4096]);
		},
	},
	soulheart: {
		inherit: true,
		onAnyFaint() {
			((!this.field.battlefield && this.field.isTerrain('mistyterrain')) || this.field.isBattlefield(['rainbowfield','fairytalefield']))? this.boost({spa: 1, spd: 1}, this.effectState.target) : this.boost({spa: 1}, this.effectState.target);
		},
	},
	blaze: {
		inherit: true,
		onModifyAtk(atk, attacker, defender, move) {
			if (this.field.isBattlefield('frozendimensionalfield')) return;
			if (move.type === 'Fire' && (attacker.hp <= attacker.maxhp / 3 || this.field.isBattlefield(['volcanicfield','infernalfield']) || attacker.abilityState.blaze)) {
				this.debug('Blaze boost');
				return this.chainModify(1.5);
			}
		},
		onModifySpA(atk, attacker, defender, move) {
			if (this.field.isBattlefield('frozendimensionalfield')) return;
			if (move.type === 'Fire' && (attacker.hp <= attacker.maxhp / 3 || this.field.isBattlefield(['volcanicfield','infernalfield']) || attacker.abilityState.blaze)) {
				this.debug('Blaze boost');
				return this.chainModify(1.5);
			}
		},
		onUpdate(pokemon) {
			if (this.field.isBattlefield('volcanictopfield') && this.field.battlefieldState.erupt  && !pokemon.abilityState.blaze) pokemon.abilityState.blaze = true;
		},
	},
	iceface: {
		inherit: true,
		onDamagePriority: 1,
		onDamage(damage, target, source, effect) {
			if (effect?.effectType === 'Move' && (effect.category === 'Physical' || this.field.isBattlefield('frozendimensionalfield')) && target.species.id === 'eiscue') {
				this.add('-activate', target, 'ability: Ice Face');
				this.effectState.busted = true;
				return 0;
			}
		},
		onUpdate(pokemon) {
			if (pokemon.species.id === 'eiscue' && this.effectState.busted) {
				pokemon.formeChange('Eiscue-Noice', this.effect, true);
			}
		},
		onSwitchIn(pokemon) {
			if (this.field.isBattlefield(['volcanicfield','infernalfield', 'volcanictopfield'])) {
				this.add('-activate', pokemon, 'ability: Ice Face');
				this.effectState.busted = true;
			}
		},
	},
	aftermath: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			if (!target.hp && this.checkMoveMakesContact(move, source, target, true)) {
				this.field.isBattlefield('corrosivemistfield')? this.damage(source.baseMaxhp / 2, source, target) : this.damage(source.baseMaxhp / 4, source, target);
			}
		},
	},
	merciless: {
		inherit: true,
		onModifyCritRatio(critRatio, source, target) {
			if (target && (['psn', 'tox'].includes(target.status) || this.field.isBattlefield(['corrosivemistfield','murkwatersurfacefield', 'corrosivefield', 'wastelandfield']))) return 5;
		},
	},
	toxicboost: {
		inherit: true,
		onBasePower(basePower, attacker, defender, move) {
			if ((attacker.status === 'psn' || attacker.status === 'tox' || this.field.isBattlefield(['corrosivemistfield','murkwatersurfacefield', 'corrosivefield', 'wastelandfield'])) && move.category === 'Physical') {
				return this.chainModify(this.field.isBattlefield('corruptedcavefield')? 2 : 1.5);
			}
		},
	},
	icebody: {
		inherit: true,
		onResidual(target) {
			if ((target.species.id === 'glaceon' && target.hasItem('glaceoncrest')) || ['hail', 'snowscape'].includes(target.effectiveWeather()) || this.field.isBattlefield(['icyfield','frozendimensionalfield', 'snowymountainfield'])) {
				this.heal(target.baseMaxhp / 16);
			}
		},
		onWeather(target, source, effect) {},
		onImmunity(type, pokemon) {
			if (type === 'hail') return false;
		},
	},
	slushrush: {
		inherit: true,
		onModifySpe(spe, pokemon) {
			if (this.field.isWeather(['hail', 'snowscape']) || this.field.isBattlefield(['icyfield','frozendimensionalfield', 'snowymountainfield'])) {
				return this.chainModify(2);
			}
		},
	},
	snowcloak: {
		inherit: true,
		onModifyAccuracy(accuracy, target) {
			if (typeof accuracy !== 'number') return;
			if ((target.species.id === 'glaceon' && target.hasItem('glaceoncrest')) || this.field.isWeather(['hail', 'snowscape']) || this.field.isBattlefield(['icyfield','frozendimensionalfield', 'snowymountainfield'])) {
				this.debug('Snow Cloak - decreasing accuracy');
				return this.chainModify([3277, 4096]);
			}
		},
	},
	liquidvoice: {
		inherit: true,
		onModifyType(move, pokemon) {
			if (move.flags['sound'] && !pokemon.volatiles['dynamax']) { // hardcode
				move.type = this.field.isBattlefield('icyfield') ? 'Ice' : 'Water';
			}
		},
	},
	refrigerate: {
		inherit: true,
		onBasePowerPriority: 23,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.field.isBattlefield(['icyfield','frozendimensionalfield', 'snowymountainfield'])? this.chainModify(1.5) : this.chainModify([4915, 4096]);
		},
	},
	hydration: {
		inherit: true,
		onResidual(pokemon) {
			if (pokemon.status && (['raindance', 'primordialsea'].includes(pokemon.effectiveWeather()) || this.field.isBattlefield(['watersurfacefield','underwaterfield']))) {
				this.debug('hydration');
				this.add('-activate', pokemon, 'ability: Hydration');
				pokemon.cureStatus();
			}
		},
	},
	schooling: {
		inherit: true,
		onStart(pokemon) {
			if (pokemon.baseSpecies.baseSpecies !== 'Wishiwashi' || pokemon.level < 20 || pokemon.transformed) return;
			if (pokemon.hp > pokemon.maxhp / 4 || this.field.isBattlefield(['watersurfacefield','underwaterfield','murkwatersurfacefield'])) {
				if (pokemon.species.id === 'wishiwashi') {
					pokemon.formeChange('Wishiwashi-School');
				}
			} else {
				if (pokemon.species.id === 'wishiwashischool') {
					pokemon.formeChange('Wishiwashi');
				}
			}
		},
		onResidual(pokemon) {
			if (
				pokemon.baseSpecies.baseSpecies !== 'Wishiwashi' || pokemon.level < 20 ||
				pokemon.transformed || !pokemon.hp
			) return;
			if (pokemon.hp > pokemon.maxhp / 4 || this.field.isBattlefield(['watersurfacefield','underwaterfield','murkwatersurfacefield'])) {
				if (pokemon.species.id === 'wishiwashi') {
					pokemon.formeChange('Wishiwashi-School');
				}
			} else {
				if (pokemon.species.id === 'wishiwashischool') {
					pokemon.formeChange('Wishiwashi');
				}
			}
		},
	},
	surgesurfer: {
		inherit: true,
		onModifySpe(spe) {
			if (this.field.isTerrain('electricterrain') || this.field.isBattlefield(['watersurfacefield','underwaterfield','murkwatersurfacefield','shortcircuitfield'])) {
				return this.chainModify(2);
			}
		},
	},
	swiftswim: {
		inherit: true,
		onModifySpe(spe, pokemon) {
			if (['raindance', 'primordialsea'].includes(pokemon.effectiveWeather()) || this.field.isBattlefield(['watersurfacefield','underwaterfield','murkwatersurfacefield'])) {
				return this.chainModify(2);
			}
		},
	},
	torrent: {
		inherit: true,
		onModifyAtk(atk, attacker, defender, move) {
			if (move.type === 'Water' && (attacker.hp <= attacker.maxhp / 3 || this.field.isBattlefield(['watersurfacefield','underwaterfield']))) {
				this.debug('Torrent boost');
				return this.chainModify(1.5);
			}
		},
		onModifySpA(atk, attacker, defender, move) {
			if (move.type === 'Water' && (attacker.hp <= attacker.maxhp / 3 || this.field.isBattlefield('watersurfacefield'))) {
				this.debug('Torrent boost');
				return this.chainModify(1.5);
			}
		},
	},
	waterveil: {
		inherit: true,
		onUpdate(pokemon) {
			if (pokemon.status === 'brn' || (pokemon.status && this.field.isBattlefield(['watersurfacefield','underwaterfield']))) {
				this.add('-activate', pokemon, 'ability: Water Veil');
				pokemon.cureStatus();
			}
		},
		onSetStatus(status, target, source, effect) {
			if (this.field.isBattlefield(['watersurfacefield','underwaterfield'])) {
				this.add('-immune', target, '[from] ability: Water Veil');
				return false;
			}
			if (status.id !== 'brn') return;
			if ((effect as Move)?.status) {
				this.add('-immune', target, '[from] ability: Water Veil');
			}
			return false;
		},
	},
	gooey: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			if (this.checkMoveMakesContact(move, source, target, true)) {
				this.add('-ability', target, 'Gooey');
				let boostVal = this.field.isBattlefield(['murkwatersurfacefield','swampfield'])? -2 : -1;
				if (this.field.isBattlefield('wastelandfield')) source.trySetStatus('psn', target)
				this.boost({spe: boostVal}, source, target, null, true);
			}
		},
	},
	liquidooze: {
		inherit: true,
		onSourceTryHeal(damage, target, source, effect) {
			this.debug("Heal is occurring: " + target + " <- " + source + " :: " + effect.id);
			const canOoze = ['drain', 'leechseed', 'strengthsap'];
			if (canOoze.includes(effect.id)) {
				let damageMod = this.field.isBattlefield(['murkwatersurfacefield', 'corruptedcavefield', 'wastelandfield'])? 2 : 1;
				this.damage(damage*damageMod);
				return 0;
			}
		},
	},
	stench: {
		inherit: true,
		onModifyMove(move) {
			if (move.category !== "Status") {
				this.debug('Adding Stench flinch');
				if (!move.secondaries) move.secondaries = [];
				for (const secondary of move.secondaries) {
					if (secondary.volatileStatus === 'flinch') return;
				}
				let chanceMod = this.field.isBattlefield(['murkwatersurfacefield', 'backalleyfield', 'cityfield', 'wastelandfield'])? 2 : 1
				move.secondaries.push({
					chance: 10*chanceMod,
					volatileStatus: 'flinch',
				});
			}
		},
	},
	berserk: {
		inherit: true,
		onAfterMoveSecondary(target, source, move) {
			this.effectState.checkedBerserk = true;
			if (!source || source === target || !target.hp || !move.totalDamage) return;
			const lastAttackedBy = target.getLastAttackedBy();
			if (!lastAttackedBy) return;
			const damage = move.multihit && !move.smartTarget ? move.totalDamage : lastAttackedBy.damage;
			if (target.hp <= target.maxhp / 2 && target.hp + damage > target.maxhp / 2) {
				let boostVal = this.field.isBattlefield('dragonsdenfield')? 2 : 1
				this.boost({spa: boostVal}, target, target);
			}
		},
	},
	shedskin: {
		inherit: true,
		onResidual(pokemon) {
			if (pokemon.hp && pokemon.status && (this.field.isBattlefield('dragonsdenfield')? true : this.randomChance(33, 100))) {
				this.debug('shed skin');
				this.add('-activate', pokemon, 'ability: Shed Skin');
				if (pokemon.cureStatus() && this.field.isBattlefield('dragonsdenfield')) {
					pokemon.heal(pokemon.baseMaxhp/4)
					this.boost({def: -1, spd: -1, spa: 1, spe: 1})
					this.hint(`${pokemon.name}'s scaled sheen glimmers brightly!`)
				}
			}
		},
	},
	flamebody: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			if (this.field.isBattlefield('frozendimensionalfield')) return;
			if (this.checkMoveMakesContact(move, source, target)) {
				if (this.randomChance(3, 10)) {
					source.trySetStatus('brn', target);
				}
			}
		},
	},
	flareboost: {
		inherit: true,
		onBasePower(basePower, attacker, defender, move) {
			if (this.field.isBattlefield('frozendimensionalfield')) return;
			if ((attacker.status === 'brn' && move.category === 'Special') || this.field.isBattlefield('infernalfield')) {
				return this.chainModify(1.5);
			}
		},
	},
	flashfire: {
		inherit: true,
		onTryHit(target, source, move) {
			if (source.hasAbility('wildfire') && this.field.isBattlefield('infernalfield')) return;
			if (this.field.isBattlefield('frozendimensionalfield')) return;
			if (target !== source && move.type === 'Fire') {
				move.accuracy = true;
				if (!target.addVolatile('flashfire')) {
					this.add('-immune', target, '[from] ability: Flash Fire');
				}
				return null;
			}
		},
		onUpdate(pokemon) {
			if (this.field.isBattlefield('frozendimensionalfield') && pokemon.volatiles['flashfire']) pokemon.removeVolatile('flashfire');
			if (this.field.isBattlefield('infernalfield') && !pokemon.volatiles['flashfire']) pokemon.addVolatile('flashfire');
		},
		condition: {
			noCopy: true, // doesn't get copied by Baton Pass
			onStart(target) {
				this.add('-start', target, 'ability: Flash Fire');
			},
			onModifyAtkPriority: 5,
			onModifyAtk(atk, attacker, defender, move) {
				if (move.type === 'Fire') {
					this.debug('Flash Fire boost');
					return this.chainModify(1.5);
				}
			},
			onModifySpAPriority: 5,
			onModifySpA(atk, attacker, defender, move) {
				if (move.type === 'Fire') {
					this.debug('Flash Fire boost');
					return this.chainModify(1.5);
				}
			},
			onEnd(target) {
				this.add('-end', target, 'ability: Flash Fire', '[silent]');
			},
		},
	},
	wellbakedbody: {
		inherit: true,
		onTryHit(target, source, move) {
			if (source.hasAbility('wildfire') && this.field.isBattlefield('infernalfield')) return;
			const onTryHit = BaseAbilities.wellbakedbody.onTryHit;
			if (typeof onTryHit === 'function') return onTryHit.call(this, target, source, move);
		},
	},
	magmaarmor: {
		inherit: true,
		onUpdate(pokemon) {
			if (pokemon.status === 'frz' && !this.field.isBattlefield('frozendimensionalfield')) {
				this.add('-activate', pokemon, 'ability: Magma Armor');
				pokemon.cureStatus();
			};
			if (this.field.isBattlefield('volcanictopfield') && this.field.battlefieldState.erupt  && !pokemon.abilityState.active) pokemon.abilityState.active = true;
		},
		onImmunity(type, pokemon) {
			if (this.field.isBattlefield('frozendimensionalfield')) return;
			if (type === 'frz') return false;
		},
		onTryHit(target, source, move) {
			if (source.hasAbility('wildfire') && this.field.isBattlefield('infernalfield')) return;
			if (target !== source && target.abilityState.active && move.type === 'Fire') {
				this.add('-immune', target, '[from] ability: Magma Armor');
				return null;
			}
		},
	},
	solarpower: {
		inherit: true,
		onModifySpA(spa, pokemon) {
			if (this.field.isBattlefield('frozendimensionalfield')) return;
			if (['sunnyday', 'desolateland'].includes(pokemon.effectiveWeather())) {
				return this.chainModify(1.5);
			}
		},
		onWeather(target, source, effect) {
			if (this.field.isBattlefield('frozendimensionalfield')) return;
			if ((target.species.id === 'sunflora' && target.hasItem('sunfloracrest')) || target.hasItem('utilityumbrella')) return;
			if (effect.id === 'sunnyday' || effect.id === 'desolateland') {
				this.damage(target.baseMaxhp / 8, target, target);
			}
		},
	},
	hungerswitch: {
		inherit: true,
		onResidual(pokemon) {
			if (pokemon.species.baseSpecies !== 'Morpeko' || pokemon.terastallized) return;
			let targetForme = pokemon.species.name === 'Morpeko' ? 'Morpeko-Hangry' : 'Morpeko';
			if (this.field.isBattlefield('frozendimensionalfield')) targetForme = 'Morpeko-Hangry';
			if (pokemon.species.name != targetForme) pokemon.formeChange(targetForme); //added IF to avoid formechange animation
		},
	},
	aerilate: {
		inherit: true,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.field.isBattlefield(['skyfield', 'mountainfield', 'snowymountainfield'])? this.chainModify(1.5) : this.chainModify([4915, 4096]);
		},
	},
	galewings: {
		inherit: true,
		onModifyPriority(priority, pokemon, target, move) {
			if ((move?.type === 'Flying' && pokemon.hp === pokemon.maxhp) || this.field.isBattlefield('skyfield') || (this.field.isBattlefield(['mountainfield', 'snowymountainfield']) && this.field.isWeather('deltastream'))) return priority + 1;
		},
	},
	longreach: {
		inherit: true,
		onEffectiveness(typeMod, target, type) {
			if (type === 'Flying' && this.field.isBattlefield('skyfield')) return 1;
		},
	},
	baddreams: {
		inherit: true,
		onResidual(pokemon) {
			if (!pokemon.hp) return;
			if (this.field.isBattlefield('rainbowfield')) return;
			for (const target of pokemon.foes()) {
				if (target.status === 'slp' || target.hasAbility('comatose')) {
					let damageMod = this.field.isBattlefield('infernalfield')? 2 : 1
					this.damage(target.baseMaxhp * damageMod / 8, target, pokemon);
				}
			}
		},
		onFoeTrapPokemon(pokemon) {
			if (!this.field.isBattlefield('infernalfield')) return;
			if (!pokemon.hasAbility('baddreams') && pokemon.isAdjacent(this.effectState.target)) {
				pokemon.tryTrap(true);
				this.hint(`${pokemon.name}'s terrible dreams prevent it from being switched out!`)
			}
		},
		onFoeMaybeTrapPokemon(pokemon, source) {
			if (!this.field.isBattlefield('infernalfield')) return;
			if (!source) source = this.effectState.target;
			if (!source || !pokemon.isAdjacent(source)) return;
			if (!pokemon.hasAbility('baddreams')) {
				pokemon.maybeTrapped = true;
			}
		},
	},
	perishbody: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			if (this.field.isBattlefield('blessedfield')) return;
			if (!this.checkMoveMakesContact(move, source, target)) return;
			if (this.field.isBattlefield(['infernalfield', 'dimensionalfield', 'hauntedfield'])) source.addVolatile('trapped', source, move, 'trapper');
			if (this.field.isBattlefield("infernalfield")) target.addVolatile('infernalperish');

			if (this.field.isBattlefield('deuxfinalisfield')) source.trySetStatus('ptr', target);
			let announced = false;
			for (const pokemon of [target, source]) {
				if (pokemon.volatiles['perishsong']) continue;
				if (!announced) {
					this.add('-ability', target, 'Perish Body');
					announced = true;
				}
				pokemon.addVolatile('perishsong');
			}
			if (target.getVolatile('infernalperish')) target.removeVolatile('infernalperish');
		},
	},
	screencleaner: {
		inherit: true,
		onStart(pokemon) {
			let activated = false;
			for (const condition of ['reflect', 'lightscreen', 'auroraveil', 'arenitewall']) {
				for (const side of [pokemon.side, ...pokemon.side.foeSidesWithConditions()]) {
					if (!side.getSideCondition(condition)) continue;
					if (!activated) this.add('-activate', pokemon, 'ability: Screen Cleaner');
					activated = true;
					side.removeSideCondition(condition);
				}
			}
		},
	},
	shadowshield: {
		inherit: true,
		onSourceModifyDamage(damage, source, target, move) {
			let fieldMod = (this.field.isBattlefield('darkcrystalcavernfield') || this.field.isBattlefield('starlightarenafield'))? 0.75 : 1;
			if (target.hp >= target.maxhp || this.field.isBattlefield('dimensionalfield')) {
				this.debug('Shadow Shield weaken');
				return this.chainModify(0.5*fieldMod);
			}
			if (this.field.isBattlefield(['darkcrystalcavernfield', 'starlightarenafield', 'newworldfield'])) {
				this.debug('Field weaken')
				return this.chainModify(fieldMod)
			}
		},
	},
	wonderskin: {
		inherit: true,
		onModifyAccuracy(accuracy, target, source, move) {
			if (move.category === 'Status' && typeof accuracy === 'number') {
				this.debug('Wonder Skin - modifying accuracy');
				let val = this.field.isBattlefield('rainbowfield')? 0 : 50;
				return val
			}
		},
	},
	cursedbody: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			if (this.field.isBattlefield('blessedfield')) return;
			if (source.volatiles['disable']) return;
			if (!move.isMax && !move.flags['futuremove'] && move.id !== 'struggle') {
				if (this.randomChance(3, 10)) {
					source.addVolatile('disable', this.effectState.target);
				}
			}
			if (!target.hp && this.field.isBattlefield('hauntedfield')) {
				source.addVolatile('disable', this.effectState.target);
			}
		},
	},
	justified: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			if (move.type === 'Dark') {
				this.field.isBattlefield('blessedfield')? this.boost({atk: 2}) : this.boost({ atk: 1 });
			}
		},
	},
	beadsofruin: {
		inherit: true,
		onAnyModifySpD(spd, target, source, move) {
			if (this.field.isBattlefield('deuxfinalisfield') && target.isAlly(this.effectState.target)) return;
			return BaseAbilities.beadsofruin.onAnyModifySpD!.call(this, spd, target, source, move);
		},
	},
	swordofruin: {
		inherit: true,
		onAnyModifyDef(def, target, source, move) {
			if (this.field.isBattlefield('deuxfinalisfield') && target.isAlly(this.effectState.target)) return;
			return BaseAbilities.swordofruin.onAnyModifyDef!.call(this, def, target, source, move);
		},
	},
	tabletsofruin: {
		inherit: true,
		onAnyModifyAtk(atk, source, target, move) {
			if (this.field.isBattlefield('deuxfinalisfield') && source.isAlly(this.effectState.target)) return;
			return BaseAbilities.tabletsofruin.onAnyModifyAtk!.call(this, atk, source, target, move);
		},
	},
	vesselofruin: {
		inherit: true,
		onAnyModifySpA(spa, source, target, move) {
			if (this.field.isBattlefield('deuxfinalisfield') && source.isAlly(this.effectState.target)) return;
			return BaseAbilities.vesselofruin.onAnyModifySpA!.call(this, spa, source, target, move);
		},
	},
	aurabreak: {
		inherit: true,
		onAnyTryPrimaryHit(target, source, move) {
			if (this.field.isBattlefield('deuxfinalisfield') && !source.isAlly(this.effectState.target)) return;
			return BaseAbilities.aurabreak.onAnyTryPrimaryHit!.call(this, target, source, move);
		},
	},
	darkaura: {
		inherit: true,
		onAnyBasePower(basePower, source, target, move) {
			if (this.field.isBattlefield('deuxfinalisfield') && !source.isAlly(this.effectState.target)) return;
			return BaseAbilities.darkaura.onAnyBasePower!.call(this, basePower, source, target, move);
		},
	},
	fairyaura: {
		inherit: true,
		onAnyBasePower(basePower, source, target, move) {
			if (this.field.isBattlefield('deuxfinalisfield') && !source.isAlly(this.effectState.target)) return;
			return BaseAbilities.fairyaura.onAnyBasePower!.call(this, basePower, source, target, move);
		},
	},
	powerspot: {
		inherit: true,
		onAllyBasePower(basePower, attacker, defender, move) {
			if (attacker !== this.effectState.target) {
				this.debug('Power Spot boost');
				return ( (!this.field.battlefield && this.field.isTerrain('psychicterrain')) || this.field.isBattlefield(['blessedfield', 'hauntedfield', 'bewitchedwoodsfield', 'deepearthfield', 'deuxfinalisfield']))? this.chainModify(1.5) : this.chainModify([5325, 4096]);
			}
		},
	},
	stancechange: {
		inherit: true,
		onModifyMove(move, attacker, defender) {
			if (attacker.species.baseSpecies !== 'Aegislash' || attacker.transformed) return;
			if (move.category === 'Status' && move.id !== 'kingsshield') return;
			const targetForme = (move.id === 'kingsshield' ? 'Aegislash' : 'Aegislash-Blade');
			if (attacker.species.name !== targetForme) {
				if (this.field.isBattlefield(['fairytalefield', 'chessboardfield'])) {
					if (targetForme === 'Aegislash') {
						this.boost({def: 1, atk: -1})
					}
					if (targetForme === 'Aegislash-Blade') {
						this.boost({atk: 1, def: -1})
					}
				}
				attacker.formeChange(targetForme);
			}
		},
	},
	steelyspirit: {
		inherit: true,
		onAllyBasePower(basePower, attacker, defender, move) {
			if (move.type === 'Steel') {
				this.debug('Steely Spirit boost');
				return this.field.isBattlefield('fairytalefield')? this.chainModify(2) : this.chainModify(1.5);
			}
		},
	},
	mirrorarmor: {
		inherit: true,
		onFoeTryMove(target, source, move) {
			const targetAllExceptions = ['perishsong', 'flowershield', 'rototiller'];
			if (move.target === 'foeSide' || (move.target === 'all' && !targetAllExceptions.includes(move.id))) {
				return;
			}

			const dazzlingHolder = this.effectState.target;
			if ((source.isAlly(dazzlingHolder) || move.target === 'all') && move.priority > 0.1 && this.field.isBattlefield('starlightarenafield')) {
				this.attrLastMove('[still]');
				this.add('cant', dazzlingHolder, 'ability: Mirror Armor', move, `[of] ${target}`);
				return false;
			}
		},
	},
	victorystar: {
		inherit: true,
		onAllyBasePower(basePower, attacker, defender, move) {
			if (this.field.isBattlefield(['starlightarenafield', 'newworldfield'])) {
				this.debug('Victory Star boost');
				return this.chainModify(1.5);
			}
		},
	},
	purepower: {
		inherit: true,
		onModifyAtkPriority: 5,
		onModifyAtk(atk) {
			if (this.field.isTerrain('psychicterrain')) return;
			return this.chainModify(2);
		},
		onModifySpAPriority: 5,
		onModifySpA(spa) {
			if (!this.field.isTerrain('psychicterrain')) return;
			return this.chainModify(2);
		},
	},
	zenmode: {
		inherit: true,
		onResidual(pokemon) {
			if (pokemon.baseSpecies.name === 'Darmanitan' && pokemon.hasItem('darmanitancrest')) return;
			if (pokemon.baseSpecies.baseSpecies !== 'Darmanitan' || pokemon.transformed) {
				return;
			}
			if ((pokemon.hp <= pokemon.maxhp / 2 || (!this.field.battlefield && this.field.isTerrain('psychicterrain')) || this.field.isBattlefield('beachfield')) && !['Zen', 'Galar-Zen'].includes(pokemon.species.forme)) {
				pokemon.addVolatile('zenmode');
			} else if (pokemon.hp > pokemon.maxhp / 2 && ['Zen', 'Galar-Zen'].includes(pokemon.species.forme)) {
				pokemon.addVolatile('zenmode'); // in case of base Darmanitan-Zen
				pokemon.removeVolatile('zenmode');
			}
		},
	},
	beastboost: {
		inherit: true,
		onSourceAfterFaint(length, target, source, effect) {
			let mod = this.field.isBattlefield('dimensionalfield')? 2 : 1;
			if (effect && effect.effectType === 'Move') {
				const bestStat = source.getBestStat(true, true);
				this.boost({ [bestStat]: length*mod }, source);
			}
		},
	},
	pressure: {
		inherit: true,
		onDeductPP(target, source) {
			if (target.isAlly(source)) return;
			return this.field.isBattlefield('dimensionalfield') ? 2 : 1;
		},
	},
	shadowtag: {
		inherit: true,
		onFoeTrapPokemon(pokemon) {
			if (this.field.isBattlefield('dimensionalfield') && pokemon.hasType('Ghost') && !pokemon.hasAbility('shadowtag') && pokemon.isAdjacent(this.effectState.target)) {
				if (!pokemon.trapped) pokemon.trapped = 'hidden';
			} else {
				BaseAbilities.shadowtag.onFoeTrapPokemon!.call(this, pokemon);
			}
		},
		onStart(pokemon) {
			if (!this.field.isBattlefield('hauntedfield')) return;
			for (const target of pokemon.foes()) {
				if (target.item) {
					this.add('-item', target, target.getItem().name, '[from] ability: Frisk', `[of] ${pokemon}`);
				}
			}
		},
	},
	effectspore: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			if (this.checkMoveMakesContact(move, source, target) && !source.status && source.runStatusImmunity('powder')) {
				let chance = this.field.isBattlefield(['bewitchedwoodsfield', 'forestfield', 'wastelandfield'])? 50 : 100;
				const r = this.random(chance);
				if (r < 11) {
					source.setStatus('slp', target);
				} else if (r < 21) {
					source.setStatus('par', target);
				} else if (r < 30) {
					source.setStatus('psn', target);
				}
			}
		},
	},
	flowerveil: {
		inherit: true,
		onAllyTryBoost(boost, target, source, effect) {
			if ((source && target === source) || !target.hasType('Grass') || !this.field.isBattlefield('bewitchedwoodsfield')) return;
			let showMsg = false;
			let i: BoostID;
			for (i in boost) {
				if (boost[i]! < 0) {
					delete boost[i];
					showMsg = true;
				}
			}
			if (showMsg && !(effect as ActiveMove).secondaries) {
				const effectHolder = this.effectState.target;
				this.add('-block', target, 'ability: Flower Veil', `[of] ${effectHolder}`);
			}
		},
		onAllySetStatus(status, target, source, effect) {
			if ((target.hasType('Grass') || this.field.isBattlefield('bewitchedwoodsfield')) && source && target !== source && effect && effect.id !== 'yawn') {
				this.debug('interrupting setStatus with Flower Veil');
				if (effect.name === 'Synchronize' || (effect.effectType === 'Move' && !effect.secondaries)) {
					const effectHolder = this.effectState.target;
					this.add('-block', target, 'ability: Flower Veil', `[of] ${effectHolder}`);
				}
				return null;
			}
		},
		onAllyTryAddVolatile(status, target) {
			if ((target.hasType('Grass') || this.field.isBattlefield('bewitchedwoodsfield')) && status.id === 'yawn') {
				this.debug('Flower Veil blocking yawn');
				const effectHolder = this.effectState.target;
				this.add('-block', target, 'ability: Flower Veil', `[of] ${effectHolder}`);
				return null;
			}
		},
		onAnyModifyDamage(damage, source, target, move) {
			if ((target === this.effectState.target || (target.isAlly(this.effectState.target) && target.hasType('Grass'))) && this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth >= 3) {
				this.hint('The Flower Veil softened the attack!');
				return this.chainModify(0.5);
			}
		},
	},
	competitive: {
		inherit: true,
		onAfterEachBoost(boost, target, source, effect) {
			if (!source || target.isAlly(source) || this.field.isBattlefield('chessboardfield')) {
				return;
			}
			let statsLowered = false;
			let i: BoostID;
			for (i in boost) {
				if (boost[i]! < 0) {
					statsLowered = true;
				}
			}
			if (statsLowered) {
				this.boost({ spa: this.field.isBattlefield('cityfield')? 3 : 2 }, target, target, null, false, true);
				if (this.field.isBattlefield('colosseumfield')) {
					this.boost({ spd: 2 }, target, target, null, false, true);
				}
			}
		},
		onBasePowerPriority: 19,
		onBasePower(basePower, attacker, defender, move) {
			if (this.field.isBattlefield('chessboardfield')) {
				const modifier = Math.min(2, 1 + 1.25 * (1 - attacker.hp / attacker.maxhp));
				return this.chainModify(modifier);
			}
		},
	},
	punkrock: {
		inherit: true,
		onBasePower(basePower, attacker, defender, move) {
			if (move.flags['sound']) {
				this.debug('Punk Rock boost');
				return this.chainModify(this.field.isBattlefield(['bigtoparenafield', 'cavefield'])? 1.5 : [5325, 4096]);
			}
		},
	},
	download: {
		inherit: true,
		onStart(pokemon) {
			let totaldef = 0;
			let totalspd = 0;
			let boostAmount = this.field.isBattlefield(['factoryfield', 'backalleyfield','cityfield'])? 2: 1
			for (const target of pokemon.foes()) {
				totaldef += target.getStat('def', false, true);
				totalspd += target.getStat('spd', false, true);
			} 
			if (this.field.isBattlefield(['shortcircuitfield', 'glitchfield'])) {
				this.boost({ atk: 1, spa: 1 });
			} else if (totaldef && totaldef >= totalspd) {
				this.boost({ spa: boostAmount });
			} else if (totalspd) {
				this.boost({ atk: boostAmount });
			}
		},
	},
	motordrive: {
		inherit: true,
		onTryHit(target, source, move) {
			if (target !== source && move.type === 'Electric') {
				let boostAmount = this.field.isBattlefield('factoryfield')? 2 : 1;
				if (!this.boost({ spe: boostAmount })) {
					this.add('-immune', target, '[from] ability: Motor Drive');
				}
				return null;
			}
		},
	},
	steelworker: {
		inherit: true,
		onModifyAtk(atk, attacker, defender, move) {
				let boostAmount = this.field.isBattlefield('factoryfield')? 2 : 1.5 ;
			if (move.type === 'Steel') {
				this.debug('Steelworker boost');
				return this.chainModify(boostAmount);
			}
		},
		onModifySpA(atk, attacker, defender, move) {
				let boostAmount = this.field.isBattlefield('factoryfield')? 2 : 1.5 ;
			if (move.type === 'Steel') {
				this.debug('Steelworker boost');
				return this.chainModify(boostAmount);
			}
		},
	},
	technician: {
		inherit: true,
		onBasePower(basePower, attacker, defender, move) {
			const basePowerAfterMultiplier = this.modify(basePower, this.event.modifier);
			const crested = attacker.species.id === 'cinccino' && attacker.hasItem('cinccinocrest') && move.multihit && !this.dex.moves.get(move.id).multihit;
			const maximumBP = crested || this.field.isBattlefield(['factoryfield', 'concertvenuefield']) ? 80 : 60;
			this.debug(`Base Power: ${basePowerAfterMultiplier}`);
			if (basePowerAfterMultiplier <= maximumBP) {
				this.debug('Technician boost');
				return this.chainModify(1.5);
			}
		},
	},
	magicbounce: {
		inherit: true,
		onTryHit(target, source, move) {
			if (target === source || move.hasBounced || !move.flags['reflectable'] || target.isSemiInvulnerable()) {
				return;
			}
			const newMove = this.dex.getActiveMove(move.id);
			newMove.hasBounced = true;
			newMove.pranksterBoosted = false;
			if (this.field.isBattlefield('mirrorarenafield')) this.boost({evasion: 1}, target)
			this.actions.useMove(newMove, target, { target: source });
			return null;
		},
		onAllyTryHitSide(target, source, move) {
			if (target.isAlly(source) || move.hasBounced || !move.flags['reflectable'] || target.isSemiInvulnerable()) {
				return;
			}
			const newMove = this.dex.getActiveMove(move.id);
			newMove.hasBounced = true;
			newMove.pranksterBoosted = false;
			if (this.field.isBattlefield('mirrorarenafield')) this.boost({evasion: 1})
			this.actions.useMove(newMove, this.effectState.target, { target: source });
			move.hasBounced = true; // only bounce once in free-for-all battles
			return null;
		},
	},
	swarm: {
		inherit: true,
		onModifyAtk(atk, attacker, defender, move) {
			if ((move.type === 'Bug' && attacker.hp <= attacker.maxhp / 3) || this.field.isBattlefield(['flowergardenfield','forestfield'])) {
				this.debug('Swarm boost');
				let modifier = 1.5;
				if (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth >= 3) modifier = 1.8;
				if (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 5) modifier = 2;
				return this.chainModify(modifier);
			}
		},
		onModifySpA(atk, attacker, defender, move) {
			if ((move.type === 'Bug' && attacker.hp <= attacker.maxhp / 3) || this.field.isBattlefield(['flowergardenfield','forestfield'])) {
				this.debug('Swarm boost');
				let modifier = 1.5;
				if (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth >= 3) modifier = 1.8;
				if (this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 5) modifier = 2;
				return this.chainModify(modifier);
			}
		},
	},
	poisonpoint: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			if (this.checkMoveMakesContact(move, source, target)) {
				if (this.field.isBattlefield(['corruptedcavefield', 'wastelandfield'])? this.randomChance(6, 10) : this.randomChance(3, 10)) {
					source.trySetStatus('psn', target);
				}
			}
		},
	},
	poisontouch: {
		inherit: true,
		onSourceDamagingHit(damage, target, source, move) {
			// Despite not being a secondary, Shield Dust / Covert Cloak block Poison Touch's effect
			if (target.hasAbility('shielddust') || target.hasItem('covertcloak')) return;
			if (this.checkMoveMakesContact(move, target, source)) {
				if (this.field.isBattlefield('corruptedcavefield')? this.randomChance(6, 10) : this.randomChance(3, 10)) {
					target.trySetStatus('psn', source);
				}
			}
		},
	},
	defiant: {
		inherit: true,
		onAfterEachBoost(boost, target, source, effect) {
			if (!source || target.isAlly(source)) {
				return;
			}
			let statsLowered = false;
			let i: BoostID;
			for (i in boost) {
				if (boost[i]! < 0) {
					statsLowered = true;
				}
			}
			if (statsLowered) {
				this.boost({ atk: this.field.isBattlefield('backalleyfield')? 3 : 2 }, target, target, null, false, true);
				if (this.field.isBattlefield('colosseumfield')) {
					this.boost({ def: 2 }, target, target, null, false, true);
				}
			}
		},
	},
	emergencyexit: {
		inherit: true,
		onEmergencyExit(target) {
			if (this.field.isBattlefield('colosseumfield')) {
				this.boost({spe: 2});
				return;
			}
			if (!this.canSwitch(target.side) || target.forceSwitchFlag || target.switchFlag) return;
			for (const side of this.sides) {
				for (const active of side.active) {
					active.switchFlag = false;
				}
			}
			target.switchFlag = true;
			this.add('-activate', target, 'ability: Emergency Exit');
		},
	},
	quickdraw: {
		inherit: true,
		onFractionalPriority(priority, pokemon, target, move) {
			if (move.category !== "Status" && this.randomChance(3, 10)) {
				this.add('-activate', pokemon, 'ability: Quick Draw');
				if (this.field.isBattlefield('colosseumfield')) move.willCrit = true;
				return 0.1;
			}
		},
	},
	frisk: {
		inherit: true,
		onStart(pokemon) {
			for (const target of pokemon.foes()) {
				if (this.field.isBattlefield('cityfield')) {this.hint('Just a routine inspection.'); this.boost({spd: -1}, target)}
				if (target.item) {
					this.add('-item', target, target.getItem().name, '[from] ability: Frisk', `[of] ${pokemon}`);
					if (this.field.isBattlefield('backalleyfield') && !pokemon.item) {
						const yourItem = pokemon.takeItem(target);
						if (!yourItem) continue;
						if (!target.setItem(yourItem)) {
							pokemon.item = yourItem.id; // bypass setItem so we don't break choicelock or anything
							continue;
						}
						this.hint("Don't mind if I do!")
						this.add('-item', target, yourItem, '[from] ability: Frisk', `[of] ${pokemon}`);
					}
				}
			}
		},
	},
	hustle: {
		inherit: true,
		onModifyAtk(atk) {
			return this.modify(atk, this.field.isBattlefield(['backalleyfield','cityfield'])? 1.75 : 1.5);
		},
		onSourceModifyAccuracy(accuracy, target, source, move) {
			if (move.category === 'Physical' && typeof accuracy === 'number') {
				return this.chainModify(this.field.isBattlefield(['backalleyfield','cityfield'])? [2, 3] : [3277, 4096]);
			}
		},
	},
	sandforce: {
		inherit: true,
		onBasePower(basePower, attacker, defender, move) {
			if (this.field.isWeather('sandstorm') || this.field.isBattlefield(['desertfield', 'beachfield'])) {
				if (move.type === 'Rock' || move.type === 'Ground' || move.type === 'Steel') {
					this.debug('Sand Force boost');
					return this.chainModify([5325, 4096]);
				}
			}
		},
	},
	sandrush: {
		inherit: true,
		onModifySpe(spe, pokemon) {
			if (this.field.isWeather('sandstorm') || this.field.isBattlefield(['desertfield', 'beachfield'])) {
				return this.chainModify(2);
			}
		},
	},
	sandveil: {
		inherit: true,
		onModifyAccuracy(accuracy) {
			if (typeof accuracy !== 'number') return;
			if (this.field.isWeather('sandstorm') || this.field.isBattlefield(['desertfield', 'beachfield'])) {
				this.debug('Sand Veil - decreasing accuracy');
				return this.chainModify([3277, 4096]);
			}
		},
	},
	grasspelt: {
		inherit: true,
		onModifyDef(pokemon) {
			if (this.field.isTerrain('grassyterrain') || this.field.isBattlefield('forestfield')) return this.chainModify(1.5);
		},
	},
	powerconstruct: {
		inherit: true,
		onResidual(pokemon) {
			if (pokemon.baseSpecies.baseSpecies !== 'Zygarde' || pokemon.transformed || !pokemon.hp) return;
			if (pokemon.species.id === 'zygardecomplete' || pokemon.hp > pokemon.maxhp / 2) return;
			this.add('-activate', pokemon, 'ability: Power Construct');
			pokemon.formeChange('Zygarde-Complete', this.effect, true);
			if (this.field.isBattlefield('deepearthfield'))  {
				this.hint(`The core's energy empowered ${pokemon.name}!`)
				this.boost({atk: 1, def: 1, spa: 1, spd: 1, spe: 1})
			};
			pokemon.formeRegression = true;
		},
	},

	// Additions
	accumulation: {
		onAfterMove(source, target, move) {
			if (['swallow', 'spitup'].includes(move.id)) {
				source.addVolatile('noaccumulation')
			}
		},
		onResidualOrder: 28,
		onResidualSubOrder: 2,
		onResidual(pokemon) {
			if (pokemon.activeTurns && !pokemon.volatiles['noaccumulation']) {
				pokemon.addVolatile('stockpile')
			}
			pokemon.removeVolatile('noaccumulation')
		},
		flags: {},
		shortDesc: "Grants a stack of Stockpile at the end of the turn.",
		desc: "Grants a stack of Stockpile at the end of each turn with the associated stat changes. This will not happen if the moves Spit Up or Stockpile were used.",
		name: "Accumulation",
		rating: 4.5,
		num: 0,
	},
	execution: {
		onTryBoost(boost, target, source, effect) {
			if (source && target === source) return;
			if (boost.atk && boost.atk < 0) {
				delete boost.atk;
				if (!(effect as ActiveMove).secondaries) {
					this.add("-fail", target, "unboost", "Attack", "[from] ability: Execution", "[of] " + target);
				}
			}
			if (boost.spa && boost.spa < 0) {
				delete boost.spa;
				if (!(effect as ActiveMove).secondaries) {
					this.add("-fail", target, "unboost", "Sp. Attack", "[from] ability: Execution", "[of] " + target);
				}
			}
		},
		onSourceAfterFaint(length, target, source, effect) {
			if (effect && effect.effectType === 'Move') {
				this.heal(source.baseMaxhp / 8);
			}
		},
		onBasePowerPriority: 19,
		onBasePower(basePower, attacker, defender, move) {
			if (defender.hp < defender.maxhp/2) {
				return this.chainModify(2);
			}
		},
		flags: {breakable: 1},
		shortDesc: "Prevents Atk. and Sp.Atk. drops from other Pokémon. Heals 1/8 on kill. x2 damage on foes under 1/2 max HP.",
		name: "Execution",
		rating: 0.5,
		num: 1,
	},
	inexorable: {
		onBasePowerPriority: 21,
		onBasePower(basePower, pokemon, target, move) {
			let boosted = false;
			for (const target of this.getAllActive()) {
				if (target === pokemon) continue;
				if (this.queue.willMove(target)) {
					boosted = true;
					break;
				}
			}
			if (boosted && move.type === "Dragon") {
				this.debug('Inexorable boost');
				return this.chainModify(1.3);
			}
		},
		flags: {},
		shortDesc: "Boosts Dragon-type moves by 30% if moving before foe.",
		name: "Inexorable",
		rating: 2.5,
		num: 2,
	},
	lunaridol: {
		onModifySpAPriority: 5,
		onModifySpA(atk, attacker, defender, move) {
			if (this.field.isWeather(['hail', 'snowscape'])) {
				this.debug('Lunar Idol boost');
				return this.chainModify(1.5);
			}
		},
		onBasePowerPriority: 21,
		onBasePower(basePower, pokemon, target, move) {
			if (move.type === "Ice") {
				return this.chainModify(1.5)
			}
		},
		onSwitchIn(pokemon) { //Levitate added in scripts
				this.add('-activate', pokemon, 'ability: Lunar Idol');

		},
		flags: {breakable: 1},
		shortDesc: "Grants effects of Levitate. x1.5 Sp.Atk in Hail and Snow. x1.5 power to Ice-type moves.",
		name: "Lunar Idol",
		rating: 3.5,
		num: 3,
	},
	prismpower: {
		onSwitchIn(pokemon) {
			if (!pokemon.abilityState.prismPower) {
				this.boost({atk: 1, def: 1, spa: 1, spd: 1, spe: 1}, pokemon, pokemon, this.effect);
				this.add('-activate', pokemon, 'ability: Prism Power');
				pokemon.abilityState.PrismPower = true; // If this is just something I can do, should prolly do this for Accumulation too
			}
		},
		flags: {failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, cantsuppress: 1},
		shortDesc: "Boosts Atk, Sp.Atk, Def, Sp.Def, and Speed by 1 stage on switch-in. Once per battle.",
		name: "Prism Power",
		rating: 3.5,
		num: 4,
	},
	reflector: {
		onStart(pokemon) {
			const foes = pokemon.side.foe.active;
			let target = foes[foes.length - 1 - pokemon.position];
			if (!target?.hp) target = pokemon.foes()[0];
			if (!target) return;
			this.effectState.types = target.terastallized && target.terastallized !== 'Stellar' ? [target.terastallized] : target.types.slice(0, 2);
			pokemon.apparentType = pokemon.getTypes().join('/');
			this.add('-start', pokemon, 'typechange', pokemon.apparentType, '[from] ability: Reflector');
		},
		onModifyMove(move) {
			if (move.id !== 'reflecttype') return;
			const reflector = this.effectState;
			move.onHit = function (target, source) {
				if (source.terastallized) return false;
				const types = target.terastallized && target.terastallized !== 'Stellar' ? [target.terastallized] : target.types.slice(0, 2);
				if (reflector.types?.join() === types.join()) return false;
				reflector.types = types;
				source.apparentType = source.getTypes().join('/');
				this.add('-start', source, 'typechange', source.apparentType, '[from] ability: Reflector');
			};
		},
		onModifyType(move, source, target) {
			if (move.id !== 'mirrorbeam') return;
			move.type = source.baseSpecies.types[0];
			if (!target?.hp) return;
			let bestEffectiveness = -Infinity;
			for (const type of [...(this.effectState.types || []), move.type]) {
				if (!target.runImmunity(type)) continue;
				const effectiveness = this.dex.getEffectiveness(type, target);
				if (effectiveness > bestEffectiveness) {
					move.type = type;
					bestEffectiveness = effectiveness;
				}
			}
		},
		onType(types) {
			if (this.effectState.types) return [...new Set([...types, ...this.effectState.types])];
		},
		onEffectiveness(typeMod, target, type, move) {
			if (!target || this.suppressingAbility(target)) return;
			if (move.type === type && this.effectState.types?.includes(type)) return -1;
		},
		flags: {},
		shortDesc: "On entry, gains the foe's types. Each copied type resists itself. Reflect Type refreshes them.",
		name: "Reflector",
		rating: 3.5,
		num: 5,
	},
	resuscitation: {
		onBeforeFaint(pokemon) {
			if (!['parasaevian', 'parasectaevian'].includes(pokemon.baseSpecies.id)) return;
			this.add('-ability', pokemon, 'Resuscitation');
			pokemon.formeChange(pokemon.baseSpecies.name + '-Zombie', this.effect, true);
			pokemon.faintQueued = false;
			pokemon.hp = pokemon.maxhp;
			this.add('-heal', pokemon, pokemon.getHealth, '[from] ability: Resuscitation');
			if (this.field.isBattlefield('hauntedfield')) {
				let activate = false;
				const boosts: SparseBoostsTable = {};
				let i: BoostID;
				for (i in pokemon.boosts) {
					if (pokemon.boosts[i] < 0) {
						activate = true;
						boosts[i] = 0;
					}
				}
				if (activate) {
					pokemon.setBoost(boosts);
					this.add('-clearnegativeboost', pokemon, '[silent]');
				}
			}
			return false;
		},
		flags: {failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, cantsuppress: 1},
		shortDesc: "Paras-Aevian or Parasect-Aevian only: allows the Pokémon to revive at full health.",
		name: "Resuscitation",
		rating: 3.5,
		num: 6,
	},
	solaridol: {
		onModifyAtkPriority: 5,
		onModifyAtk(atk, attacker, defender, move) {
			if (this.field.isWeather(['sunnyday', 'desolateland'])) {
				this.debug('Solar Idol boost');
				return this.chainModify(1.5);
			}
		},
		onBasePowerPriority: 21,
		onBasePower(basePower, pokemon, target, move) {
			if (move.type === "Fire") {
				return this.chainModify(1.5)
			}
		},
		onSwitchIn(pokemon) { // Added in scripts
				this.add('-activate', pokemon, 'ability: Solar Idol');

		},
		flags: {breakable: 1},
		shortDesc: "Grants effects of Levitate. x1.5 Atk in Sun. x1.5 power to Fire-type moves.",
		name: "Solar Idol",
		rating: 3.5,
		num: 7,
	},
	stoppn: {
		onDamagePriority: 1,
		onFoeDamage(damage, target, source, effect) {
			if (effect.id === 'psn' || effect.id === 'tox') {
				this.boost({def: -1, spd: -1});
				return false;
			}
		},
		flags: {},
		shortDesc: "Raises Def. and Sp.Def. by 1 stage when taking poison damage.",
		name: "Stop \\PN",
		rating: 3.5,
		num: 8,
	},
	storm9: {
		onStart(source) {
			const result = this.random(5);
			switch (result) {
				case 0:
					this.field.setWeather('raindance');
					this.hint("Storm-9 created a downpour!")
					break;
				case 1:
					this.field.setWeather('hail');
					this.hint("Storm-9 brought hailfall!")
					break;
				case 2:
					this.field.setWeather('sandstorm');
					this.hint("Storm-9 whipper up a duststorm!")
					break;
				case 3:
					this.field.setWeather('deltastream');
					this.hint("Storm-9 whipped up terrible winds!")
					break;
				default:
					this.field.setWeather('shadowsky') //need to add shadow sky from pokemon XD
					this.hint("Storm-9 shrouded the sky in a dark aura...")
				}
		},
		onResidual(target, source, effect) {
			const result = this.random(5);
			switch (result) {
				case 0:
					this.field.setWeather('raindance');
					this.hint("Storm-9 created a downpour!")
					break;
				case 1:
					this.field.setWeather('hail');
					this.hint("Storm-9 brought hailfall!")
					break;
				case 2:
					this.field.setWeather('sandstorm');
					this.hint("Storm-9 whipper up a duststorm!")
					break;
				case 3:
					this.field.setWeather('deltastream');
					this.hint("Storm-9 whipped up terrible winds!")
					break;
				default:
					this.field.setWeather('shadowsky') //need to add shadow sky from pokemon XD
					this.hint("Storm-9 shrouded the sky in a dark aura...")
				}
		},
		onModifyMove(move, source, target) {
			if (move.id === 'weatherball') {
				move.target = 'allAdjacentFoes'
			}
		},
		flags: {},
		shortDesc: "Summons a random weather on switch-in. Changes weather at the end of the turn.",
		name: "Storm-9",
		rating: 4,
		num: 9,
	},
	temporalshift: {
		onTryBoost(boost, target, source, effect) {
			let showMsg = false;
			let i: BoostID;
			for (i in boost) {
				if (boost[i]! < 0) {
					delete boost[i];
					showMsg = true;
				}
			}
			if (showMsg && !(effect as ActiveMove).secondaries && effect.id !== 'octolock') {
				this.add("-fail", target, "unboost", "[from] ability: Temporal Shift", "[of] " + target);
			}
		},
		onResidual(target, source, effect) {
			if (!target.side.addSlotCondition(target, 'futuremove')) return false;
			Object.assign(target.side.slotConditions[target.position]['futuremove'], {
				move: 'hex',
				source: source,
				moveData: {
					id: 'hex',
					name: "Hex",
					accuracy: 100,
					basePower: target.status? 130 : 65,
					category: "Special",
					priority: 0,
					flags: {metronome: 1, futuremove: 1},
					effectType: 'Move',
					type: 'Ghost',
				},
			});
			this.add('-start', source, 'Hex');
			return this.NOT_FAIL;
		},
		flags: {breakable: 1, failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, cantsuppress: 1},
		shortDesc: "Prevents stat drops. Will attempt to use Hex with a 3-turn delay, every turn.",
		name: "Temporal Shift",
		rating: 2,
		num: 10,
	},
	trueshot: {
		onBasePowerPriority: 19,
		onBasePower(basePower, attacker, defender, move) {
			if (move.flags['bullet']) {
				return this.chainModify(1.3);
			}
		},
		flags: {},
		shortDesc: "This Pokemon's bullet-based attacks have 1.5x power.",
		name: "True Shot",
		rating: 3.5,
		num: 11,
	},
	worldofnightmares: {
		onUpdate(pokemon) {
			if (pokemon.status === 'slp') {
				this.add('-activate', pokemon, 'ability: World of Nightmares');
				pokemon.cureStatus();
			}
		},
		onSetStatus(status, target, source, effect) {
			if (status.id !== 'slp') return;
			if ((effect as Move)?.status) {
				this.add('-immune', target, '[from] ability: World of Nightmares');
			}
			return false;
		},
		onTryAddVolatile(status, target) {
			if (status.id === 'yawn') {
				this.add('-immune', target, '[from] ability: World of Nightmares');
				return null;
			}
		},
		onStart(pokemon) {
			let activated = false;
			for (const target of pokemon.adjacentFoes()) {
				target.setStatus('worldofnightmares')
			}
		},
		condition: {
			name: 'worldofnightmares',
			effectType: 'Status',
			onStart(target, source, sourceEffect) {
				this.effectState.stage = 0;
				this.add('-status', target, 'worldofnightmares');
			},
			onSwitchIn() {
				this.effectState.stage = 0;
			},
			onResidualOrder: 9,
			onResidual(pokemon) {
				let mod = 1;
				if (this.field.isBattlefield('newworldfield')) mod = 2;
				if (this.effectState.stage < 31) {
					this.effectState.stage++;
				}
				this.damage(this.clampIntRange(pokemon.baseMaxhp * mod / 32, 1) * this.effectState.stage);
			},
		},
		flags: {breakable: 1, failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, cantsuppress: 1},
		name: "World of Nightmares",
		shortDesc: "Immune to sleep. Causes foe to take increasing residual damage. Dream Eater and Nightmare never fail.",
		rating: 1.5,
		num: 12,
	},
	chifocus: {
		onAllyModifyCritRatio(ratio, pokemon) {
			if (pokemon.alliesAndSelf().find(ally => ally.hasAbility('chifocus')) === this.effectState.target) return ratio + (this.field.isBattlefield('beachfield') ? 3 : 2);
		},
		flags: {},
		name: "Chi Focus",
		rating: 3,
		num: 0,
		shortDesc: "Raises the critical-hit ratio of the user's side by two stages.",
	},
	coalfurnace: {
		onTryHit(target, source, move) {
			if (target !== source && move.type === 'Rock') {
				target.addVolatile('coalfurnace');
				this.add('-immune', target, '[from] ability: Coal Furnace');
				return null;
			}
		},
		onResidualOrder: 28,
		onResidual(pokemon) {
			if (this.field.isBattlefield(['cavefield', 'infernalfield', 'rockyfield', 'volcanicfield', 'volcanictopfield'])) {
				pokemon.addVolatile('coalfurnace');
				this.boost({spe: 1}, pokemon);
			}
		},
		condition: {
			noCopy: true,
			onBasePower(basePower, pokemon, target, move) {
				if (pokemon.hasAbility('coalfurnace') && move.type === 'Fire') return this.chainModify(1.5);
			},
		},
		flags: {breakable: 1},
		name: "Coal Furnace",
		rating: 3,
		num: 0,
		shortDesc: "Absorbs Rock moves, powering up Fire moves by 50% until switched out.",
	},
	deadeye: {
		onModifyCritRatio(critRatio) {
			return critRatio + 1;
		},
		onModifyDamage: BaseAbilities.sniper.onModifyDamage,
		flags: {},
		name: "Deadeye",
		rating: 3,
		num: 0,
		shortDesc: "Raises the user's critical-hit ratio by one stage and boosts critical-hit damage by 50%.",
	},
	defragment: {
		onStart(pokemon) {
			if (this.field.isBattlefield('glitchfield')) {
				this.boost({def: 1, spd: 1}, pokemon);
				return;
			}
			let atk = 0;
			let spa = 0;
			for (const foe of pokemon.foes()) {
				atk += foe.getStat('atk', false, true);
				spa += foe.getStat('spa', false, true);
			}
			const amount = this.field.isBattlefield(['factoryfield', 'cityfield', 'backalleyfield']) ? 2 : 1;
			this.boost(spa > atk ? {spd: amount} : {def: amount}, pokemon);
		},
		onSourceAccuracy() {
			return true;
		},
		flags: {},
		name: "Defragment",
		rating: 3,
		num: 0,
		shortDesc: "On entry, raises the defense matching the foes' stronger offense. Its moves cannot miss.",
	},
	desserttray: {
		onResidualOrder: 5,
		onResidual(pokemon) {
			for (const ally of pokemon.alliesAndSelf()) this.heal(ally.baseMaxhp / 16, ally, pokemon);
		},
		flags: {},
		name: "Dessert Tray",
		rating: 3,
		num: 0,
		shortDesc: "At the end of each turn, heals the user and its allies by 1/16 of their maximum HP.",
	},
	extrafluffymane: {
		onAnyModifyDamage(damage, source, target) {
			if (target.alliesAndSelf().find(ally => ally.hasAbility('extrafluffymane')) === this.effectState.target) return this.chainModify(0.75);
		},
		onDamagingHit(damage, target, source, move) {
			if (target.hp && source.hp && this.checkMoveMakesContact(move, source, target)) {
				if (source.addVolatile('partiallytrapped', target, this.dex.getActiveMove('bind'))) source.volatiles['partiallytrapped'].duration = 5;
			}
		},
		flags: {breakable: 1},
		name: "Extra-Fluffy Mane",
		rating: 3,
		num: 0,
		shortDesc: "The user's side takes 25% less damage. Contact attackers are bound for five turns.",
	},
	foamspray: {
		onDamagingHit(damage, target) {
			const def = this.field.isBattlefield(['watersurfacefield', 'swampfield', 'murkwatersurfacefield']) ? -2 : -1;
			for (const pokemon of target.adjacentFoes().concat(target.adjacentAllies())) this.boost({def}, pokemon, target);
		},
		flags: {},
		name: "Foam Spray",
		rating: 3,
		num: 0,
		shortDesc: "When hit, lowers the Defense of all adjacent Pokémon.",
	},
	gravitycontrol: {
		onStart(pokemon) {
			this.field.addPseudoWeather('gravity', pokemon);
		},
		flags: {},
		name: "Gravity Control",
		rating: 3,
		num: 0,
		shortDesc: "Sets Gravity on entry and can levitate even under Gravity.",
	},
	hotshot: {
		onAnyInvulnerabilityPriority: 1,
		onAnyInvulnerability: BaseAbilities.noguard.onAnyInvulnerability,
		onAnyAccuracy: BaseAbilities.noguard.onAnyAccuracy,
		onBasePower(basePower, pokemon, target, move) {
			if (['electroball', 'highjumpkick', 'jumpkick', 'rollingkick', 'doublekick', 'triplekick', 'lowkick', 'blazekick',
				'shadowball', 'energyball', 'bulletseed', 'mudshot', 'iceball', 'megakick', 'weatherball', 'barrage', 'gunkshot',
				'mistball', 'rockblast', 'mirrorshot', 'gyroball', 'anchorshot', 'pollenpuff', 'tropkick', 'snipeshot', 'tarshot',
				'pyroball', 'scaleshot', 'thunderouskick', 'axekick', 'alphashot', 'stackingshot'].includes(move.id)) return this.chainModify(1.3);
		},
		flags: {},
		name: "Hotshot",
		rating: 3,
		num: 0,
		shortDesc: "Moves used by or against the user cannot miss. Its ball, kick, and shot moves are 30% stronger.",
	},
	invigorate: {
		onAllyTryHeal(this: Battle, amount: number, target: Pokemon) {
			if (target.alliesAndSelf().find(ally => ally.hasAbility('invigorate')) === this.effectState.target) return Math.floor(amount * 1.2);
		},
		flags: {},
		name: "Invigorate",
		rating: 3,
		num: 0,
		shortDesc: "The user and its allies receive 20% more healing.",
	},
	junglebeat: {
		onModifyMove(move) {
			if (move.type === 'Grass') move.flags.sound = 1;
		},
		onBasePower(basePower, pokemon, target, move) {
			if (move.flags.sound) return this.chainModify(this.field.isBattlefield(['bigtoparenafield', 'cavefield', 'concertvenuefield', 'forestfield']) ? 1.5 : 1.3);
		},
		onSourceModifyDamage(damage, source, target, move) {
			if (move.flags.sound) return this.chainModify(0.5);
		},
		flags: {},
		name: "Jungle Beat",
		rating: 3,
		num: 0,
		shortDesc: "Grass moves become sound moves. Boosts sound moves by 30% and halves incoming sound damage.",
	},
	memoryleak: {
		onAfterEachBoost(boost, target, source, effect) {
			if (effect?.id === 'memoryleak' || (source && source !== target && source.isAlly(target))) return;
			const boosts: SparseBoostsTable = {};
			for (const stat in boost) {
				const amount = boost[stat as BoostID]!;
				if (amount > 0) boosts[stat as BoostID] = amount;
			}
			if (Object.keys(boosts).length) {
				for (const ally of target.adjacentAllies()) this.boost(boosts, ally, target, this.effect);
			}
		},
		flags: {},
		name: "Memory Leak",
		rating: 3,
		num: 0,
		shortDesc: "Copies the user's stat increases to its ally.",
	},
	pollenflight: {
		onResidualOrder: 10,
		onResidual(pokemon) {
			for (const foe of pokemon.foes()) {
				if (foe.hasType('Grass')) continue;
				const damage = this.damage(foe.baseMaxhp / (foe.volatiles['leechseed'] ? 32 : 16), foe, pokemon);
				if (damage) this.heal(damage, pokemon, foe, this.dex.conditions.get('drain'));
			}
		},
		flags: {},
		name: "Pollenflight",
		rating: 3,
		num: 0,
		shortDesc: "Drains 1/16 of each non-Grass foe's maximum HP per turn, or 1/32 if seeded.",
	},
	protectiverime: {
		onAfterMove(pokemon, target, move) {
			if (move.flags.sound && pokemon.moveThisTurnResult && pokemon.side.addSideCondition('auroraveil', pokemon, this.effect)) {
				pokemon.side.sideConditions['auroraveil'].duration = 2;
			}
		},
		onAnyTryHit(target, source, move) {
			if (move.flags.sound && source === this.effectState.target && source !== target && source.isAlly(target)) return null;
		},
		flags: {},
		name: "Protective Rime",
		rating: 3,
		num: 0,
		shortDesc: "Successful sound moves set Aurora Veil for two turns. Allies are immune to the user's sound moves.",
	},
	quakeproof: {
		onAnyModifyDamage(damage, source, target, move) {
			if (move.type === 'Ground' && target.alliesAndSelf().find(ally => ally.hasAbility('quakeproof')) === this.effectState.target) return this.chainModify(0.5);
		},
		flags: {breakable: 1},
		name: "Quakeproof",
		rating: 3,
		num: 0,
		shortDesc: "The user's side takes half damage from Ground moves.",
	},
	saccharinenectar: {
		onStart(pokemon) {
			if (pokemon.m.saccharineNectar) return;
			pokemon.m.saccharineNectar = true;
			for (const foe of pokemon.foes()) this.boost({spe: -1}, foe, pokemon);
		},
		flags: {},
		name: "Saccharine Nectar",
		rating: 3,
		num: 0,
		shortDesc: "On its first entry each battle, lowers opposing Pokémon's Speed by one stage.",
	},
	souleater: {
		onTryHit(target, source, move) {
			if (source !== target && (move.type === 'Ghost' || (move.type === 'Dark' && this.field.isBattlefield(['dimensionalfield', 'infernalfield'])))) {
				if (!this.heal(target.baseMaxhp / 4, target)) this.add('-immune', target, '[from] ability: Soul Eater');
				return null;
			}
		},
		onResidualOrder: 5,
		onResidual(pokemon) {
			if (this.field.isBattlefield(['deuxfinalisfield', 'dimensionalfield', 'hauntedfield', 'infernalfield'])) this.heal(pokemon.baseMaxhp / 16);
		},
		flags: {breakable: 1},
		name: "Soul Eater",
		rating: 3,
		num: 0,
		shortDesc: "Absorbs Ghost attacks to restore one quarter of the user's maximum HP.",
	},
	swornduty: {
		onSwitchInPriority: -2,
		onStart(pokemon) {
			for (const ally of pokemon.adjacentAllies()) this.heal(ally.baseMaxhp / (this.field.isBattlefield('fairytalefield') ? 3 : 4), ally, pokemon);
		},
		flags: {},
		name: "Sworn Duty",
		rating: 3,
		num: 0,
		shortDesc: "On entry, restores one quarter of the ally's maximum HP.",
	},
	waterbarrage: {
		onResidualOrder: 10,
		onResidual(pokemon) {
			for (const foe of pokemon.foes()) {
				if (!foe.hasType('Water')) this.damage(foe.baseMaxhp * ((this.turn % 3) + 1) / 16, foe, pokemon);
			}
		},
		flags: {},
		name: "Water Barrage",
		rating: 3,
		num: 0,
		shortDesc: "Non-Water foes lose 2/16, 3/16, then 1/16 of their maximum HP in a three-turn cycle.",
	},
	wildfire: {
		onModifyDamage(damage, source, target) {
			if (target.status === 'brn' || this.field.isBattlefield('infernalfield')) return this.chainModify(1.5);
		},
		onResidualOrder: 10,
		onResidual(pokemon) {
			for (const foe of pokemon.foes()) {
				if (foe.hasType('Fire')) continue;
				let divisor = (foe.status === 'brn' && !(foe.species.id === 'suicune' && foe.hasItem('suicunecrest'))) ||
					pokemon.volatiles['partiallytrapped']?.sourceEffect?.id === 'firespin' ? 8 : 16;
				if (this.field.isBattlefield(['forestfield', 'flowergardenfield', 'infernalfield']) || (!this.field.battlefield && this.field.isTerrain('grassyterrain'))) divisor = 6;
				this.damage(foe.baseMaxhp / divisor, foe, pokemon);
			}
		},
		flags: {},
		name: "Wildfire",
		rating: 3,
		num: 0,
		shortDesc: "Damages non-Fire foes each turn. The user's moves deal 50% more damage to burned targets.",
	},
	silvallycrest: {
		onModifyAtk(atk, pokemon) {
			if (pokemon.species.baseSpecies === 'Silvally') return this.chainModify(1.2);
		},
		onModifySpA(spa, pokemon) {
			if (pokemon.species.baseSpecies === 'Silvally') return this.chainModify(1.2);
		},
		onStart(pokemon) {
			if (pokemon.species.baseSpecies !== 'Silvally') return;
			const type = pokemon.getItem().onMemory || 'Normal';
			pokemon.setType(type, true);
			const ability = silvabilities[type];
			if (ability) pokemon.addVolatile('ability:' + ability);
		},
		flags: {failroleplay: 1, noreceiver: 1, noentrain: 1, notrace: 1, failskillswap: 1, cantsuppress: 1},
		name: "Silvally Crest",
		shortDesc: "Silvally: 1.2x Attack and Special Attack. Ability depends on memory.",
		rating: 1.5,
		num: 13,
	},
};
export const Abilities: import('../../../sim/dex-abilities').ModdedAbilityDataTable = Dex.deepClone(ModAbilities);
