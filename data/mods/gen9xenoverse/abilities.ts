import { Abilities as Gen5 } from '../gen5/abilities';
import { Abilities as Gen7 } from '../gen7/abilities';

export const Abilities: import('../../../sim/dex-abilities').ModdedAbilityDataTable = {
	aerilate: {
		inherit: true,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([5325, 4096]);
		},
		shortDesc: "This Pokemon's Normal-type moves become Flying type and have 1.3x power.",
	},
	aftermath: {
		inherit: true,
		flags: {breakable: 1},
	},
	berserk: {
		inherit: true,
		onDamage: undefined,
		onTryEatItem: undefined,
		onAfterMoveSecondary: undefined,
		onDamagingHit(damage, target) {
			if (target.hp && target.hp <= target.maxhp / 2 && target.hp + damage > target.maxhp / 2) {
				this.boost({spa: 1}, target);
			}
		},
		shortDesc: "Raises Sp. Atk by 1 when a hit drops this Pokemon to 1/2 HP or less.",
	},
	disguise: {
		inherit: true,
		onUpdate: Gen7.disguise.onUpdate,
		shortDesc: "If Mimikyu, the first damaging hit breaks its disguise instead of dealing damage.",
	},
	drizzle: {
		inherit: true,
		onStart(pokemon) {
			if (this.field.setWeather('raindance')) this.field.weatherState.duration = 0;
		},
		shortDesc: "On switch-in, rain begins until replaced.",
	},
	drought: {
		inherit: true,
		onStart(pokemon) {
			if (this.field.setWeather('sunnyday')) this.field.weatherState.duration = 0;
		},
		shortDesc: "On switch-in, harsh sunlight begins until replaced.",
	},
	fullmetalbody: {
		inherit: true,
		flags: {breakable: 1},
	},
	galewings: {
		inherit: true,
		onModifyPriority(priority, pokemon, target, move) {
			if (move?.type === 'Flying') return priority + 1;
		},
		shortDesc: "This Pokemon's Flying-type moves have +1 priority.",
	},
	galvanize: {
		inherit: true,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([5325, 4096]);
		},
		shortDesc: "This Pokemon's Normal-type moves become Electric type and have 1.3x power.",
	},
	illuminate: {
		inherit: true,
		onTryBoost: undefined,
		onModifyMove: undefined,
		shortDesc: "No competitive use.",
	},
	innerfocus: {
		inherit: true,
		onTryBoost: undefined,
		shortDesc: "This Pokemon cannot flinch.",
	},
	multitype: {
		inherit: true,
		shortDesc: "Bidoof-Legend's type matches its Plate. Blocks Soak, Forest's Curse, and Trick-or-Treat.",
		onTryHit(target, source, move) {
			if (['soak', 'forestscurse', 'trickortreat'].includes(move.id)) return false;
		},
	},
	moody: {
		inherit: true,
		onResidual: Gen7.moody.onResidual,
		shortDesc: "Each turn, raises a random stat by 2 and lowers another by 1. Includes accuracy and evasion.",
	},
	oblivious: {
		inherit: true,
		onUpdate: Gen5.oblivious.onUpdate,
		onTryHit: Gen5.oblivious.onTryHit,
		onTryBoost: undefined,
		shortDesc: "This Pokemon cannot be infatuated or affected by Captivate.",
	},
	overcoat: {
		inherit: true,
		onImmunity: Gen5.overcoat.onImmunity,
		onTryHit: undefined,
		shortDesc: "This Pokemon takes no damage from sandstorm or hail.",
	},
	owntempo: {
		inherit: true,
		onTryBoost: undefined,
		shortDesc: "This Pokemon cannot be confused.",
	},
	pixilate: {
		inherit: true,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([5325, 4096]);
		},
		shortDesc: "This Pokemon's Normal-type moves become Fairy type and have 1.3x power.",
	},
	prankster: {
		inherit: true,
		onModifyPriority(priority, pokemon, target, move) {
			if (move?.category === 'Status') return priority + 2;
		},
		shortDesc: "This Pokemon's status moves have +2 priority.",
	},
	protean: {
		inherit: true,
		onPrepareHit(source, target, move) {
			if (move.hasBounced || move.flags['futuremove'] || move.sourceEffect === 'snatch' || move.callsMove) return;
			if (move.type && move.type !== '???' && !source.hasType(move.type)) {
				if (!source.setType(move.type)) return;
				this.add('-start', source, 'typechange', move.type, '[from] ability: Protean');
			}
		},
		shortDesc: "Before using a move of a different type, this Pokemon changes to that type.",
	},
	punkrock: {
		inherit: true,
		onBasePower(basePower, pokemon, target, move) {
			if (move.flags.sound) return this.chainModify([4915, 4096]);
		},
		onSourceModifyDamage: undefined,
		onSourceBasePower(basePower, source, target, move) {
			if (move.flags.sound) return this.chainModify(0.5);
		},
		shortDesc: "This Pokemon's sound moves have 1.2x power. Incoming sound moves have 0.5x power.",
	},
	quickfeet: {
		inherit: true,
		shortDesc: "Speed is 1.5x with a status condition. Ignores the Speed drop from paralysis.",
	},
	rattled: {
		inherit: true,
		onAfterBoost: undefined,
		shortDesc: "Raises Speed by 1 when hit by a Bug, Dark, or Ghost attack.",
	},
	refrigerate: {
		inherit: true,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([5325, 4096]);
		},
		shortDesc: "This Pokemon's Normal-type moves become Ice type and have 1.3x power.",
	},
	sandstream: {
		inherit: true,
		onStart(pokemon) {
			if (this.field.setWeather('sandstorm')) this.field.weatherState.duration = 0;
		},
		shortDesc: "On switch-in, a sandstorm begins until replaced.",
	},
	sandveil: {
		inherit: true,
		onModifyAccuracy(accuracy) {
			if (typeof accuracy === 'number' && this.field.isWeather('sandstorm')) return this.chainModify(1.2);
		},
		shortDesc: "This Pokemon's evasiveness is 1.2x in sandstorm. Immune to sandstorm damage.",
	},
	scrappy: {
		inherit: true,
		onTryBoost: undefined,
		shortDesc: "This Pokemon can hit Ghost types with Normal- and Fighting-type moves.",
	},
	shedskin: {
		inherit: true,
		onResidual(pokemon) {
			if (pokemon.hp && pokemon.status && this.randomChance(3, 10)) {
				this.add('-activate', pokemon, 'ability: Shed Skin');
				pokemon.cureStatus();
			}
		},
		shortDesc: "At the end of each turn, this Pokemon has a 30% chance to cure its status.",
	},
	slushrush: {
		inherit: true,
		onImmunity(type) {
			if (type === 'hail') return false;
		},
		shortDesc: "This Pokemon's Speed is doubled in hail. Immune to hail damage.",
	},
	snowcloak: {
		inherit: true,
		onModifyAccuracy(accuracy) {
			if (typeof accuracy === 'number' && this.field.isWeather('hail')) return this.chainModify(1.2);
		},
		shortDesc: "This Pokemon's evasiveness is 1.2x in hail. Immune to hail damage.",
	},
	snowwarning: {
		inherit: true,
		onStart(pokemon) {
			if (this.field.setWeather('hail')) this.field.weatherState.duration = 0;
		},
		shortDesc: "On switch-in, hail begins until replaced.",
	},
	solarpower: {
		inherit: true,
		onWeather(target, source, effect) {
			if (effect.id === 'sunnyday') this.damage(target.baseMaxhp / 8, target, target);
		},
		shortDesc: "In sun, Sp. Atk is 1.5x and this Pokemon loses 1/8 max HP each turn.",
	},
	tangledfeet: {
		inherit: true,
		onModifyAccuracy(accuracy, target) {
			if (typeof accuracy === 'number' && target.volatiles['confusion']) return this.chainModify(1.2);
		},
		shortDesc: "This Pokemon's evasiveness is 1.2x while confused.",
	},
	toughclaws: {
		inherit: true,
		onBasePower(basePower, pokemon, target, move) {
			if (move.flags.contact) return this.chainModify([4, 3]);
		},
		shortDesc: "This Pokemon's contact moves have 4/3 power.",
	},
	watercompaction: {
		inherit: true,
		onDamagingHit: undefined,
		onTryHit(target, source, move) {
			if (target !== source && move.type === 'Water' && this.boost({def: 1}, target)) return null;
		},
		flags: {breakable: 1},
		shortDesc: "Absorbs Water-type moves to raise Defense by 1 unless already at +6.",
	},
	weakarmor: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			if (move.category === 'Physical') this.boost({def: -1, spe: 1}, target, target);
		},
		shortDesc: "Physical hits lower this Pokemon's Defense by 1 and raise its Speed by 1.",
	},

	dirtypool: {
		onUpdate(pokemon) {
			if (this.activeMove || pokemon.baseSpecies.baseSpecies !== 'Chimaooze' || pokemon.transformed || !pokemon.hp) return;
			if (pokemon.level >= 20 && pokemon.hp > pokemon.maxhp / 4) {
				if (pokemon.species.forme !== 'Monster') pokemon.formeChange('Chimaooze-Monster');
			} else if (pokemon.species.forme === 'Monster') {
				pokemon.formeChange('Chimaooze');
			}
		},
		onEnd(pokemon) {
			if (pokemon.species.id === 'chimaoozemonster' && !pokemon.transformed && pokemon.hp && !pokemon.beingCalledBack) {
				pokemon.formeChange('Chimaooze');
			}
		},
		flags: {},
		name: "Dirty Pool",
		shortDesc: "At level 20 or higher, Chimaooze stays in Monster Form above 1/4 HP while this Ability is active.",
		rating: 4,
		num: 0,
	},

	holyguard: {
		onStart(pokemon) {
			const target = pokemon.side.foe.active[pokemon.position];
			if (!target?.hp) return;
			this.add('-ability', pokemon, 'Holy Guard');
			if (target.storedStats.atk > target.storedStats.spa) {
				this.boost({def: 1});
			} else {
				this.boost({spd: 1});
			}
		},
		flags: {},
		name: "Holy Guard",
		shortDesc: "Raises Defense if the opposing Pokemon's Atk exceeds its Sp. Atk, otherwise Sp. Def.",
		rating: 4,
		num: 0,
	},
	mysticwind: {
		onSourceBasePower(basePower, source, target, move) {
			if (move.type === 'Dragon' || move.type === 'Bug' || move.type === 'Dark' || move.type === 'Fighting') {
				return this.chainModify(0.5);
			}
		},
		flags: {},
		name: "Mystic Wind",
		shortDesc: "Halves the power of incoming Dragon, Bug, Dark, and Fighting attacks.",
		rating: 4,
		num: 0,
	},
	piggybank: {
		// Could maybe make it do the scatter coins effect, since it doubles earned money in-game
		flags: {},
		name: "Piggy Bank",
		shortDesc: "No competitive use.",
		rating: 0,
		num: 0,
	},
	raptor: {
		onModifyPriority(priority, pokemon, target, move) {
			if (!target?.hp || !['normal', 'any', 'adjacentFoe', 'randomNormal'].includes(move.target)) return;
			if (target.hp <= target.maxhp / 4) return priority + 1;
		},
		flags: {},
		name: "Raptor",
		shortDesc: "+1 priority for single-target moves against a target at 1/4 HP or less.",
		rating: 4.5,
		num: 0,
	},
	synthesizer: {
		onTryHit(target, source, move) {
			if (target !== source && move.type === 'Sound') {
				if (!this.heal(target.baseMaxhp / 4, target)) {
					this.add('-immune', target, '[from] ability: Synthesizer');
				}
				return null;
			}
		},
		flags: {breakable: 1},
		name: "Synthesizer",
		shortDesc: "This Pokemon heals 1/4 of its max HP when hit by a Sound-type move. Immune to Sound.",
		rating: 3.5,
		num: 0,
	},
	junglespirit: {
		onStart(pokemon) {
			if (pokemon.species.name === 'Shyleon' && !pokemon.transformed) {
				pokemon.formeChange('Shyleon-Astral', this.effect, true);
			}
		},
		onModifySTAB(stab, source, target, move) {
			if (move.forceSTAB || source.hasType(move.type)) {
				if (stab === 2) {
					return 2.25;
				}
				return 2;
			}
		},
		flags: {},
		name: "Jungle Spirit",
		shortDesc: "Shyleon enters Astral Form on switch-in. Same-type attacks deal 2x damage.",
		rating: 4,
		num: 0,
	},
	voicetuning: {
		onStart(pokemon) {
			if (pokemon.species.name === 'Trishout' && !pokemon.transformed) {
				pokemon.formeChange('Trishout-Astral', this.effect, true);
			}
		},
		onModifySTAB(stab, source, target, move) {
			if (move.forceSTAB || source.hasType(move.type)) {
				if (stab === 2) {
					return 2.25;
				}
				return 2;
			}
		},
		flags: {},
		name: "Voice Tuning",
		shortDesc: "Trishout enters Astral Form on switch-in. Same-type attacks deal 2x damage.",
		rating: 4,
		num: 0,
	},
	dragonarmor: {
		onStart(pokemon) {
			if (pokemon.species.name === 'Shulong' && !pokemon.transformed) {
				pokemon.formeChange('Shulong-Astral', this.effect, true);
			}
		},
		onModifySTAB(stab, source, target, move) {
			if (move.forceSTAB || source.hasType(move.type)) {
				if (stab === 2) {
					return 2.25;
				}
				return 2;
			}
		},
		flags: {},
		name: "Dragon Armor",
		shortDesc: "Shulong enters Astral Form on switch-in. Same-type attacks deal 2x damage.",
		rating: 4,
		num: 0,
	},

	cloudburst: {
		onUpdate(pokemon) {
			if (this.activeMove || pokemon.baseSpecies.baseSpecies !== 'Rapidash-X' || pokemon.transformed || !pokemon.hp) return;
			if (pokemon.hp <= pokemon.maxhp / 2) {
				if (pokemon.species.forme !== 'Storm') pokemon.formeChange('Rapidash-X-Storm');
			} else if (pokemon.species.forme === 'Storm') {
				pokemon.formeChange('Rapidash-X');
			}
		},
		onEnd(pokemon) {
			if (pokemon.species.id === 'rapidashxstorm' && !pokemon.transformed && pokemon.hp && !pokemon.beingCalledBack) {
				pokemon.formeChange('Rapidash-X');
			}
		},
		flags: {},
		name: "Cloud Burst",
		shortDesc: "Rapidash-X transforms to Storm Form at 1/2 HP or less.",
		rating: 4,
		num: 0,
	},

	equalize: {
		onModifyTypePriority: -1,
		onModifyType(move, pokemon) {
			const noModifyType = [
				'judgment', 'multiattack', 'naturalgift', 'revelationdance', 'technoblast', 'terrainpulse', 'weatherball',
			];
			if (move.type === 'Normal' && !noModifyType.includes(move.id) &&
				!(move.isZ && move.category !== 'Status') && !(move.name === 'Tera Blast' && pokemon.terastallized)) {
				move.type = 'Sound';
				move.typeChangerBoosted = this.effect;
			}
		},
		onBasePowerPriority: 23,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([5325, 4096]);
		},
		flags: {},
		name: "Equalize",
		shortDesc: "This Pokemon's Normal-type moves become Sound type and have 1.3x power.",
		rating: 4,
		num: 0,
	},
	scalate: {
		onModifyTypePriority: -1,
		onModifyType(move, pokemon) {
			const noModifyType = [
				'judgment', 'multiattack', 'naturalgift', 'revelationdance', 'technoblast', 'terrainpulse', 'weatherball',
			];
			if (move.type === 'Normal' && !noModifyType.includes(move.id) &&
				!(move.isZ && move.category !== 'Status') && !(move.name === 'Tera Blast' && pokemon.terastallized)) {
				move.type = 'Dragon';
				move.typeChangerBoosted = this.effect;
			}
		},
		onBasePowerPriority: 23,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([5325, 4096]);
		},
		flags: {},
		name: "Scalate",
		shortDesc: "This Pokemon's Normal-type moves become Dragon type and have 1.3x power.",
		rating: 4,
		num: 0,
	},
	titan: {
		onType(types, pokemon) {
			if (types.length !== 1 || types[0] !== 'Normal') return;
			switch (pokemon.item) {
			case 'heatrock':
				return ['Normal', 'Fire'];
			case 'damprock':
				return ['Normal', 'Water'];
			case 'smoothrock':
				return ['Normal', 'Electric'];
			case 'icyrock':
				return ['Normal', 'Ice'];
			case 'kingsrock':
				return ['Normal', 'Rock'];
			}
		},
		onUpdate(pokemon) {
			const type = pokemon.types.length === 1 && pokemon.types[0] === 'Normal' ? pokemon.getTypes(true)[1] : undefined;
			if (type === this.effectState.type) return;
			if (this.effectState.type) this.add('-end', pokemon, 'typeadd', '[silent]');
			this.effectState.type = type;
			if (type) this.add('-start', pokemon, 'typeadd', type, '[from] ability: Titan');
		},
		onEnd(pokemon) {
			if (this.effectState.type) this.add('-end', pokemon, 'typeadd', '[silent]');
		},
		flags: {},
		name: "Titan",
		shortDesc: "Heat, Damp, Smooth, Icy, or King's Rock adds Fire, Water, Electric, Ice, or Rock typing.",
		rating: 4,
		num: 0,
	},
	dreadspace: {
		onStart(pokemon) {
			this.add('-ability', pokemon, 'Dread Space');
		},
		onDeductPP(target, source) {
			if (target.isAlly(source)) return;
			return 3;
		},
		flags: {},
		name: "Dread Space",
		shortDesc: "If this Pokemon is the target of a foe's move, that move loses three additional PP.",
		rating: 4,
		num: 0,
	},
	solarprominence: {
		onSourceBasePower(basePower, source, target, move) {
			return this.chainModify(0.7);
		},
		flags: {breakable: 1},
		name: "Solar Prominence",
		shortDesc: "Incoming attacks have 0.7x power.",
		rating: 5,
		num: 0,
	},
	creamshield: {
		onSourceBasePower(basePower, source, target, move) {
			const hp = Math.floor(target.hp * 100 / target.maxhp);
			return this.chainModify([Math.floor(100 - 0.7 * hp), 100]);
		},
		flags: {breakable: 1},
		name: "Cream Shield",
		shortDesc: "Reduces incoming attack power by up to 70% based on remaining HP.",
		rating: 3.5,
		num: 0,
	},
	waterstream: {
		onSourceBasePower(basePower, source, target, move) {
			const speed = Math.floor(source.getStat('spe') * 100 / target.getStat('spe'));
			if (speed < 100) return this.chainModify([Math.max(30, speed), 100]);
		},
		flags: {breakable: 1},
		name: "Water Stream",
		shortDesc: "Slower foes' attacks have reduced power based on Speed, down to 30%.",
		rating: 2.5,
		num: 0,
	},
	majesticaura: {
		onFoeTryMove(target, source, move) {
			const targetAllExceptions = ['perishsong', 'flowershield', 'rototiller'];
			if (move.target === 'foeSide' || (move.target === 'all' && !targetAllExceptions.includes(move.id))) {
				return;
			}

			const auraHolder = this.effectState.target;
			if ((source?.isAlly(auraHolder) || move.target === 'all') && move.priority > 0.1) {
				this.attrLastMove('[still]');
				this.add('cant', auraHolder, 'ability: Majestic Aura', move, '[of] ' + target);
				return false;
			}
		},
		flags: {breakable: 1},
		name: "Majestic Aura",
		shortDesc: "This Pokemon and its allies are protected from opposing priority moves.",
		rating: 2.5,
		num: 0,
	},
};
