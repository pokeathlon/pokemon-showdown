import { Abilities as Gen5 } from '../gen5/abilities';
import { Abilities as Gen7 } from '../gen7/abilities';

export const Abilities: import('../../../sim/dex-abilities').ModdedAbilityDataTable = {
	aerilate: {
		inherit: true,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([5325, 4096]);
		},
		shortDesc: "This Pokemon's Normal-type moves become Flying type and have 1.3× power.",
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
		desc: "If an attack brings this Pokemon from above 1/2 of its maximum HP to 1/2 or less, its Special Attack is raised by 1 stage immediately after the hit, even during a multi-hit move.",
	},
	disguise: {
		inherit: true,
		onUpdate: Gen7.disguise.onUpdate,
		shortDesc: "(Mimikyu only) First hit deals 0 damage, breaks disguise.",
	},
	drizzle: {
		inherit: true,
		onStart(pokemon) {
			if (this.field.setWeather('raindance')) this.field.weatherState.duration = 0;
		},
		desc: "On switch-in, this Pokemon summons Rain until the weather changes.",
	},
	drought: {
		inherit: true,
		onStart(pokemon) {
			if (this.field.setWeather('sunnyday')) this.field.weatherState.duration = 0;
		},
		desc: "On switch-in, this Pokemon summons Sun until the weather changes.",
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
		shortDesc: "This Pokemon's Flying-type moves have their priority increased by 1.",
	},
	galvanize: {
		inherit: true,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([5325, 4096]);
		},
		shortDesc: "This Pokemon's Normal-type moves become Electric type and have 1.3× power.",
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
		shortDesc: "This Pokemon cannot be made to flinch.",
	},
	multitype: {
		inherit: true,
		desc: "If this Pokemon is a Bidoof-Legend, its type changes to match its held Plate. This Pokemon is immune to Soak, Forest's Curse, and Trick-or-Treat.",
		shortDesc: "If this Pokemon is a Bidoof-Legend, its type changes to match its held Plate.",
		onTryHit(target, source, move) {
			if (['soak', 'forestscurse', 'trickortreat'].includes(move.id)) return false;
		},
	},
	moody: {
		inherit: true,
		onResidual: Gen7.moody.onResidual,
		shortDesc: "Raises a random stat by 2 and lowers another stat by 1 at the end of each turn.",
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
		shortDesc: "This Pokemon is immune to damage from Sandstorm or Hail.",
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
		shortDesc: "This Pokemon's Normal-type moves become Fairy type and have 1.3× power.",
	},
	prankster: {
		inherit: true,
		onModifyPriority(priority, pokemon, target, move) {
			if (move?.category === 'Status') return priority + 2;
		},
		shortDesc: "This Pokemon's non-damaging moves have their priority increased by 2.",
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
		shortDesc: "This Pokemon's type changes to match the type of the move it is about to use.",
	},
	punkrock: {
		inherit: true,
		onBasePower(basePower, pokemon, target, move) {
			if (move.flags.sound) return this.chainModify([4915, 4096]);
		},
		shortDesc: "This Pokemon receives 1/2 damage from sound moves. Its own have 1.2× power.",
	},
	rattled: {
		inherit: true,
		onAfterBoost: undefined,
		shortDesc: "This Pokemon's Speed is raised 1 stage if hit by a Bug-, Dark-, or Ghost-type attack.",
	},
	refrigerate: {
		inherit: true,
		onBasePower(basePower, pokemon, target, move) {
			if (move.typeChangerBoosted === this.effect) return this.chainModify([5325, 4096]);
		},
		shortDesc: "This Pokemon's Normal-type moves become Ice type and have 1.3× power.",
	},
	sandstream: {
		inherit: true,
		onStart(pokemon) {
			if (this.field.setWeather('sandstorm')) this.field.weatherState.duration = 0;
		},
		desc: "On switch-in, this Pokemon summons Sandstorm until the weather changes.",
	},
	scrappy: {
		inherit: true,
		onTryBoost: undefined,
		shortDesc: "This Pokemon can hit Ghost types with Normal- and Fighting-type moves.",
	},
	snowwarning: {
		inherit: true,
		onStart(pokemon) {
			if (this.field.setWeather('hail')) this.field.weatherState.duration = 0;
		},
		shortDesc: "On switch-in, this Pokemon summons Hail until the weather changes.",
	},
	watercompaction: {
		inherit: true,
		onDamagingHit: undefined,
		onTryHit(target, source, move) {
			if (target !== source && move.type === 'Water' && this.boost({def: 1}, target)) return null;
		},
		flags: {breakable: 1},
		shortDesc: "Water-type moves raise Defense by 1 instead of hitting this Pokemon unless at +6.",
	},
	weakarmor: {
		inherit: true,
		onDamagingHit(damage, target, source, move) {
			if (move.category === 'Physical') this.boost({def: -1, spe: 1}, target, target);
		},
		shortDesc: "If hit by a physical attack, this Pokemon's Defense falls by 1 and Speed rises by 1.",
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
		shortDesc: "At level 20 or higher, Chimaooze changes to Monster Form with over 1/4 of its max HP.",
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
		desc: "On switch-in, if the opposing Pokemon's Attack is greater than its Special Attack, this Pokemon's Defense is raised by 1 stage. Otherwise, its Special Defense is raised by 1 stage.",
		shortDesc: "On switch-in, raises Def or Sp. Def by 1 based on the foe's higher attacking stat.",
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
		shortDesc: "Dragon-, Bug-, Dark-, and Fighting-type attacks against this Pokemon have 1/2 power.",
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
		shortDesc: "This Pokemon's moves gain +1 priority if they target one Pokemon at 1/4 HP or less.",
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
		shortDesc: "This Pokemon heals 1/4 of its max HP when hit by Sound-type moves. Sound immunity.",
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
		shortDesc: "On switch-in, Shyleon changes to Astral Form. Its STAB is 2 instead of 1.5.",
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
		shortDesc: "On switch-in, Trishout changes to Astral Form. Its STAB is 2 instead of 1.5.",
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
		shortDesc: "On switch-in, Shulong changes to Astral Form. Its STAB is 2 instead of 1.5.",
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
		shortDesc: "Rapidash-X changes to Storm Form if it has 1/2 or less of its max HP.",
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
		shortDesc: "This Pokemon's Normal-type moves become Sound type and have 1.3× power.",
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
		shortDesc: "This Pokemon's Normal-type moves become Dragon type and have 1.3× power.",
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
		desc: "If this Pokemon is a pure Normal type, it gains a second type based on its held item. It gains the Fire type with Heat Rock, Water type with Damp Rock, Electric type with Smooth Rock, Ice type with Icy Rock, or Rock type with King's Rock.",
		shortDesc: "If this Pokemon is a pure Normal type, it can gain a second type from its held item.",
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
		shortDesc: "Attacks against this Pokemon have 0.7× power.",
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
		desc: "The power of attacks against this Pokemon is reduced in proportion to its remaining HP, by up to 70% at full HP.",
		shortDesc: "Attacks against this Pokemon lose up to 70% of their power based on its current HP.",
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
		desc: "If the attacker is slower than this Pokemon, the power of its attacks is multiplied by the attacker's Speed divided by this Pokemon's Speed, with a minimum multiplier of 0.3.",
		shortDesc: "Attacks from slower Pokemon have their power reduced by up to 70%.",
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
