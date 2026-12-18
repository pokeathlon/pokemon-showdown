import { Moves as Base } from '../../moves';
import { Moves as Gen5 } from '../gen5/moves';
import { Moves as Gen7 } from '../gen7/moves';
import { Learnsets } from './learnsets';

export const Moves: import('../../../sim/dex-moves').ModdedMoveDataTable = {
	// Modded - most of these need type changed to Sound + bypasssub + sound flags
	chatter: {
		inherit: true,
		secondary: undefined,
		shortDesc: "No additional effect.",
		type: "Sound",
		flags: {protect: 1, sound: 1, distance: 1, bypasssub: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failmimic: 1, failinstruct: 1},
	},
	hypervoice: {
		inherit: true,
		type: "Sound",
	},
	uproar: {
		inherit: true,
		basePower: 65,
		type: "Sound",
	},
	relicsong: {
		inherit: true,
		type: "Sound",
	},
	round: {
		inherit: true,
		type: "Sound",
	},
	echoedvoice: {
		inherit: true,
		type: "Sound",
	},
	snore: {
		inherit: true,
		type: "Sound",
	},
	sonicboom: {
		inherit: true,
		flags: {protect: 1, mirror: 1, metronome: 1, sound: 1, bypasssub: 1},
		type: "Sound",
	},
	bellydrum: {
		inherit: true,
		flags: {metronome: 1, sound: 1, bypasssub: 1, snatch: 1},
		type: "Sound",
	},
	growl: {
		inherit: true,
		type: "Sound",
	},
	healbell: {
		inherit: true,
		type: "Sound",
	},
	howl: {
		inherit: true,
		target: "self",
		shortDesc: "Raises the user's Attack by 1.",
		flags: {snatch: 1, sound: 1, metronome: 1, bypasssub: 1},
		type: "Sound",
	},
	perishsong: {
		inherit: true,
		type: "Sound",
	},
	roar: {
		inherit: true,
		accuracy: 100,
		flags: {reflectable: 1, mirror: 1, sound: 1, bypasssub: 1, allyanim: 1, metronome: 1, noassist: 1, failcopycat: 1, protect: 1},
		type: "Sound",
	},
	screech: {
		inherit: true,
		type: "Sound",
	},
	sing: {
		inherit: true,
		type: "Sound",
	},
	sleeptalk: {
		inherit: true,
		flags: {failencore: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failmimic: 1, failinstruct: 1, sound: 1, bypasssub: 1},
		type: "Sound",
	},
	supersonic: {
		inherit: true,
		type: "Sound",
	},
	synchronoise: {
		inherit: true,
		pp: 15,
		flags: {protect: 1, mirror: 1, metronome: 1, sound: 1, bypasssub: 1},
		type: "Sound",
	},
	nobleroar: {
		inherit: true,
		type: "Sound",
		flags: {protect: 1, reflectable: 1, sound: 1, bypasssub: 1, metronome: 1},
	},
	boomburst: {
		inherit: true,
		desc: "Damage doubles if the target is using Dive.",
		shortDesc: "Hits adjacent Pokemon. Double damage on Dive.",
		basePower: 100,
		type: "Sound",
	},
	confide: {
		inherit: true,
		pp: 25,
		flags: {mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
		type: "Sound",
	},
	minimize: {
		inherit: true,
		desc: "Raises the user's evasiveness by 2 stages. While the user is active, the damage it takes from Body Slam, Flavor Test, Flying Press, Phantom Force, Steamroller, and Stomp is doubled. Body Slam, Flavor Test, Flying Press, and Phantom Force also do not check accuracy against the user.",
		pp: 20,
		condition: {
			noCopy: true,
			onStart(pokemon) {
				this.add('-start', pokemon, 'move: Minimize', '[silent]');
			},
			onRestart: () => null,
			onSourceModifyDamage(damage, source, target, move) {
				const boostedMoves = [
					'stomp', 'steamroller', 'bodyslam', 'flyingpress', 'phantomforce', 'flavortest',
				];
				if (boostedMoves.includes(move.id)) {
					return this.chainModify(2);
				}
			},
			onAccuracy(accuracy, target, source, move) {
				const boostedMoves = [
					'bodyslam', 'flyingpress', 'phantomforce', 'flavortest',
				];
				if (boostedMoves.includes(move.id)) {
					return true;
				}
				return accuracy;
			},
		},
	},
	rapidspin: {
		inherit: true,
		secondary: undefined,
		desc: "If this move is successful and the user has not fainted, the effects of Leech Seed and binding moves end for the user, and all hazards are removed from the user's side of the field.",
		shortDesc: "Frees user from hazards, binding, Leech Seed.",
		onAfterHit(target, pokemon, move) {
			if (!move.hasSheerForce) {
				if (pokemon.hp && pokemon.removeVolatile('leechseed')) {
					this.add('-end', pokemon, 'Leech Seed', '[from] move: Rapid Spin', '[of] ' + pokemon);
				}
				const sideConditions = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge', 'scorchedashes', 'velvetscales'];
				for (const condition of sideConditions) {
					if (pokemon.hp && pokemon.side.removeSideCondition(condition)) {
						this.add('-sideend', pokemon.side, this.dex.conditions.get(condition).name, '[from] move: Rapid Spin', '[of] ' + pokemon);
					}
				}
				if (pokemon.hp && pokemon.volatiles['partiallytrapped']) {
					pokemon.removeVolatile('partiallytrapped');
				}
			}
		},
		onAfterSubDamage(damage, target, pokemon, move) {
			if (!move.hasSheerForce) {
				if (pokemon.hp && pokemon.removeVolatile('leechseed')) {
					this.add('-end', pokemon, 'Leech Seed', '[from] move: Rapid Spin', '[of] ' + pokemon);
				}
				const sideConditions = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge', 'scorchedashes', 'velvetscales'];
				for (const condition of sideConditions) {
					if (pokemon.hp && pokemon.side.removeSideCondition(condition)) {
						this.add('-sideend', pokemon.side, this.dex.conditions.get(condition).name, '[from] move: Rapid Spin', '[of] ' + pokemon);
					}
				}
				if (pokemon.hp && pokemon.volatiles['partiallytrapped']) {
					pokemon.removeVolatile('partiallytrapped');
				}
			}
		},
	},
	defog: {
		inherit: true,
		desc: "Lowers the target's evasiveness by 1 stage. Removes Reflect, Light Screen, Aurora Veil, Safeguard, and Mist from the target's side of the field, all entry hazards from both sides of the field, and Acid Rain. A substitute prevents the evasiveness drop but not the other effects.",
		shortDesc: "Lowers evasion. Clears screens, hazards, Acid Rain.",
		onHit(target, source, move) {
			let success = false;
			if (!target.volatiles['substitute'] || move.infiltrates) success = !!this.boost({evasion: -1});
			const removeTarget = [
				'reflect', 'lightscreen', 'auroraveil', 'safeguard', 'mist', 'spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge',
				'velvetscales', 'scorchedashes',
			];
			const removeAll = [
				'spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge', 'velvetscales', 'scorchedashes',
			];
			for (const targetCondition of removeTarget) {
				if (target.side.removeSideCondition(targetCondition)) {
					success = true;
					if (!removeAll.includes(targetCondition)) continue;
					this.add('-sideend', target.side, this.dex.conditions.get(targetCondition).name, '[from] move: Defog', '[of] ' + source);
				}
			}
			for (const sideCondition of removeAll) {
				if (source.side.removeSideCondition(sideCondition)) {
					this.add('-sideend', source.side, this.dex.conditions.get(sideCondition).name, '[from] move: Defog', '[of] ' + source);
					success = true;
				}
			}
			if (this.field.removePseudoWeather('acidrain')) success = true;
			return success;
		},
	},

	absorb: {
		inherit: true,
		basePower: 40,
		flags: {protect: 1, mirror: 1, metronome: 1},
	},
	acidarmor: {
		inherit: true,
		pp: 40,
	},
	airslash: {
		inherit: true,
		pp: 20,
	},
	allyswitch: {
		inherit: true,
		priority: 1,
	},
	armorcannon: {
		inherit: true,
		flags: {protect: 1, mirror: 1, contact: 1},
	},
	aromatherapy: {
		inherit: true,
		flags: {snatch: 1, distance: 1, metronome: 1, sound: 1, bypasssub: 1},
	},
	assurance: {
		inherit: true,
		basePower: 50,
	},
	aurasphere: {
		inherit: true,
		flags: {protect: 1, mirror: 1, distance: 1, metronome: 1, bullet: 1},
	},
	autotomize: {
		inherit: true,
		onHit(pokemon) {
			if (pokemon.weighthg > 1) {
				pokemon.weighthg = Math.max(1, pokemon.weighthg / 2);
				this.add('-start', pokemon, 'Autotomize');
			}
		},
		desc: "Raises the user's Speed by 2 stages. The user's weight is halved as long as it remains active. This effect is stackable but cannot reduce the user's weight to less than 0.1 kg.",
		shortDesc: "Raises the user's Speed by 2. Halves its weight.",
	},
	babydolleyes: {
		inherit: true,
		flags: {protect: 1, reflectable: 1, mirror: 1, allyanim: 1, metronome: 1, snatch: 1},
	},
	barrier: {
		inherit: true,
		pp: 30,
	},
	belch: {
		inherit: true,
		flags: {protect: 1, mirror: 1, failmefirst: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failmimic: 1, failinstruct: 1},
	},
	bestow: {
		inherit: true,
		flags: {mirror: 1, bypasssub: 1, allyanim: 1, noassist: 1, failcopycat: 1, protect: 1},
	},
	bitterblade: {
		inherit: true,
		flags: {protect: 1, mirror: 1, metronome: 1, slicing: 1},
	},
	block: {
		inherit: true,
		flags: {reflectable: 1, mirror: 1, metronome: 1, protect: 1},
	},
	burnup: {
		inherit: true,
		flags: {protect: 1, mirror: 1, metronome: 1},
		self: {
			onHit(pokemon) {
				const types = pokemon.getTypes(true);
				if (types[0] === 'Fire') types[0] = 'Normal';
				pokemon.setType(types.filter(type => type !== 'Fire'));
				this.add('-start', pokemon, 'typechange', pokemon.getTypes().join('/'));
			},
		},
		desc: "If the user's primary type is Fire, it becomes Normal type instead. If its secondary type is Fire, it loses that type. Fails if the user is not a Fire type.",
		shortDesc: "User loses its Fire type. Must be Fire type.",
	},
	clamp: {
		inherit: true,
		desc: "Prevents the target from switching for four or five turns (five turns if the user is holding Grip Claw). At the end of each turn, the target loses 1/16 of its maximum HP (1/8 if the user is holding Binding Band), rounded down. The effect ends if the user leaves the field.",
		pp: 10,
	},
	cottonspore: {
		inherit: true,
		target: "normal",
	},
	covet: {
		inherit: true,
		pp: 40,
	},
	darkpulse: {
		inherit: true,
		flags: {protect: 1, mirror: 1, distance: 1, metronome: 1},
	},
	darkvoid: {
		inherit: true,
		shortDesc: "Causes the foe(s) to fall asleep.",
		accuracy: 80,
		onTry: undefined,
		flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1},
	},
	destinybond: {
		inherit: true,
		onPrepareHit(pokemon) {
			pokemon.removeVolatile('destinybond');
		},
		desc: "Until the user's next move, if an opposing Pokemon's attack knocks the user out, that Pokemon faints as well. This move can be used consecutively.",
	},
	detect: {
		inherit: true,
		desc: "The user is protected from most attacks made by other Pokemon during this turn. The chance of success is halved with each consecutive use.",
		priority: 3,
	},
	diamondstorm: {
		inherit: true,
		target: "normal",
		self: {chance: 50, boosts: {def: 1}},
		shortDesc: "50% chance to raise user's Defense by 1.",
	},
	dive: {
		inherit: true,
		desc: "This attack charges on the first turn and executes on the second. On the first turn, the user avoids all attacks other than Boomburst, Surf, Thunder Cage, and Whirlpool but takes double damage from them, and is also unaffected by weather. If the user is holding a Power Herb, the move completes in one turn.",
		condition: {
			...Base.dive.condition,
			onInvulnerability(target, source, move) {
				if (!['surf', 'whirlpool', 'boomburst', 'thundercage'].includes(move.id)) return false;
			},
			onSourceModifyDamage(damage, source, target, move) {
				if (['surf', 'whirlpool', 'boomburst', 'thundercage'].includes(move.id)) return this.chainModify(2);
			},
		},
	},
	dracometeor: {
		inherit: true,
		basePower: 140,
	},
	dragonpulse: {
		inherit: true,
		flags: {protect: 1, mirror: 1, distance: 1, metronome: 1},
	},
	drainingkiss: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		drain: [1, 2],
		desc: "The user recovers 1/2 the HP lost by the target, rounded half up. If Big Root is held by the user, the HP recovered is 1.3× normal, rounded half down.",
		shortDesc: "User recovers 50% of the damage dealt.",
	},
	drainpunch: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, punch: 1, metronome: 1},
	},
	dreameater: {
		inherit: true,
		flags: {protect: 1, mirror: 1, metronome: 1},
	},
	endure: {
		inherit: true,
		desc: "The user will survive attacks made by other Pokemon during this turn with at least 1 HP. The chance of success is halved with each consecutive use.",
		priority: 3,
	},
	extrasensory: {
		inherit: true,
		pp: 30,
	},
	feint: {
		inherit: true,
		flags: {noassist: 1, failcopycat: 1},
	},
	fellstinger: {
		inherit: true,
		onAfterMoveSecondarySelf(pokemon, target, move) {
			if (target && !target.hp) this.boost({atk: 2}, pokemon, pokemon, move);
		},
		shortDesc: "Raises user's Attack by 2 if this KOes the target.",
	},
	finalgambit: {
		inherit: true,
		flags: {protect: 1, metronome: 1, noparentalbond: 1, contact: 1},
	},
	fling: {
		inherit: true,
		onPrepareHit(target, source, move) {
			if (source.ignoringItem(true)) return false;
			const item = source.getItem();
			if (!item.fling || !this.singleEvent('TakeItem', item, source.itemState, source, source, move, item)) return false;
			move.basePower = item.fling.basePower;
			if (item.fling.effect) move.onHit = item.fling.effect;
			if (item.fling.status || item.fling.volatileStatus) {
				if (!move.secondaries) move.secondaries = [];
				move.secondaries.push({status: item.fling.status, volatileStatus: item.fling.volatileStatus});
			}
			source.addVolatile('fling');
		},
		desc: "The user flings its held item at the target. This move's power and effect depend on the item. If the item is a Berry, this move has 10 power and the target does not eat the Berry.",
	},
	flyingpress: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, distance: 1, nonsky: 1, metronome: 1, minimize: 1},
	},
	followme: {
		inherit: true,
		priority: 3,
	},
	freezedry: {
		inherit: true,
		secondary: undefined,
		shortDesc: "Super effective on Water.",
	},
	furycutter: {
		inherit: true,
		basePowerCallback(pokemon, target, move) {
			return move.basePower * (pokemon.volatiles['furycutter']?.multiplier || 1);
		},
		self: {
			volatileStatus: 'furycutter',
		},
		condition: {
			duration: 2,
			onStart(pokemon) {
				this.effectState.multiplier = 2;
				this.add('-start', pokemon, 'move: Fury Cutter', this.effectState.multiplier, '[silent]');
			},
			onRestart(pokemon) {
				this.effectState.multiplier = Math.min(8, this.effectState.multiplier * 2);
				this.effectState.duration = 2;
				this.add('-start', pokemon, 'move: Fury Cutter', this.effectState.multiplier, '[silent]');
			},
			onEnd(pokemon) {
				this.add('-end', pokemon, 'move: Fury Cutter', '[silent]');
			},
		},
		shortDesc: "Power doubles with each hit, up to 320.",
	},
	gigadrain: {
		inherit: true,
		flags: {protect: 1, mirror: 1, metronome: 1},
	},
	glare: {
		inherit: true,
		accuracy: 90,
	},
	gravity: {
		inherit: true,
		condition: {
			inherit: true,
			onModifyAccuracy: undefined,
			onModifyBoost(boosts) {
				if (!this.activePokemon?.hasAbility('unaware')) boosts.evasion = Math.max(-6, (boosts.evasion || 0) - 2);
			},
		},
		desc: "For 5 turns, all active Pokemon are grounded and their evasiveness is treated as being 2 stages lower.",
		shortDesc: "Grounds all Pokemon for 5 turns. -2 evasion.",
	},
	growth: {
		inherit: true,
		pp: 40,
	},
	gunkshot: {
		inherit: true,
		accuracy: 70,
	},
	gyroball: {
		inherit: true,
		pp: 10,
	},
	healingwish: {
		inherit: true,
		condition: Gen7.healingwish.condition,
	},
	healpulse: {
		inherit: true,
		flags: {protect: 1, reflectable: 1, distance: 1, heal: 1, allyanim: 1, metronome: 1},
	},
	highjumpkick: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
	},
	hornleech: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
	},
	incinerate: {
		inherit: true,
		onHit: Gen5.incinerate.onHit,
		desc: "The target loses its held item if it is a Berry. This move cannot cause Pokemon with the Sticky Hold Ability to lose their held item. Items lost to this move cannot be regained with Recycle or the Harvest Ability.",
		shortDesc: "Destroys the foe(s) Berry.",
	},
	infestation: {
		inherit: true,
		desc: "Prevents the target from switching for four or five turns (five turns if the user is holding Grip Claw). At the end of each turn, the target loses 1/16 of its maximum HP (1/8 if the user is holding Binding Band), rounded down. The effect ends if the user leaves the field.",
		pp: 25,
	},
	kingsshield: {
		inherit: true,
		desc: "The user is protected from damaging attacks during this turn. If a Pokemon makes contact with the user, its Attack is lowered by 2 stages. The chance of success is halved with each consecutive use.",
		condition: {...Gen7.kingsshield.condition, inherit: true},
		shortDesc: "Protects from attacks. Contact lowers Atk by 2.",
	},
	knockoff: {
		inherit: true,
		onBasePower: undefined,
		shortDesc: "Removes the target's held item.",
	},
	laserfocus: {
		inherit: true,
		onPrepareHit(pokemon) {
			if (pokemon.removeVolatile('laserfocus')) return false;
		},
		condition: {
			inherit: true,
			duration: undefined,
			onRestart: undefined,
			onModifyCritRatio: undefined,
		},
		desc: "The user's next attack will be a critical hit. If this move is used again before then, it fails and the effect ends.",
		shortDesc: "The user's next attack is a critical hit.",
	},
	leaftornado: {
		inherit: true,
		secondary: {chance: 30, boosts: {accuracy: -1}},
		shortDesc: "30% chance to lower the target's accuracy by 1.",
	},
	leechlife: {
		inherit: true,
		pp: 15,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
	},
	lowsweep: {
		inherit: true,
		secondary: undefined,
		boosts: {spe: -1},
	},
	lunardance: {
		inherit: true,
		condition: Gen7.lunardance.condition,
	},
	lusterpurge: {
		inherit: true,
		basePower: 70,
	},
	magicroom: {
		inherit: true,
		priority: -7,
	},
	magmastorm: {
		inherit: true,
		desc: "Prevents the target from switching for four or five turns (five turns if the user is holding Grip Claw). At the end of each turn, the target loses 1/16 of its maximum HP (1/8 if the user is holding Binding Band), rounded down. The effect ends if the user leaves the field.",
		basePower: 120,
	},
	meanlook: {
		inherit: true,
		flags: {reflectable: 1, mirror: 1, metronome: 1, protect: 1},
	},
	megadrain: {
		inherit: true,
		basePower: 60,
		flags: {protect: 1, mirror: 1, metronome: 1},
	},
	meteormash: {
		inherit: true,
		accuracy: 85,
	},
	milkdrink: {
		inherit: true,
		pp: 10,
	},
	mistball: {
		inherit: true,
		basePower: 70,
	},
	moonblast: {
		inherit: true,
		secondary: {chance: 10, boosts: {spa: -1}},
		shortDesc: "10% chance to lower the target's Sp. Atk by 1.",
	},
	mudsport: {
		inherit: true,
		pseudoWeather: undefined,
		volatileStatus: 'mudsport',
		condition: Gen5.mudsport.condition,
		onTry() {
			if (this.getAllActive().some(pokemon => pokemon.volatiles['mudsport'])) return false;
		},
		target: "self",
		desc: "While the user is active, all Electric-type attacks used by any active Pokemon have their power multiplied by 0.33. Fails if this effect is already active for any Pokemon.",
		shortDesc: "Weakens Electric-type attacks to 1/3 their power.",
	},
	nuzzle: {
		inherit: true,
		secondary: undefined,
		status: 'par',
	},
	outrage: {
		inherit: true,
		pp: 15,
	},
	paraboliccharge: {
		inherit: true,
		flags: {protect: 1, mirror: 1, metronome: 1},
	},
	petalblizzard: {
		inherit: true,
		category: "Special",
	},
	pinmissile: {
		inherit: true,
		desc: "Hits two to five times. Has a 1/3 chance each to hit two or three times and a 1/6 chance each to hit four or five times. If one of the hits breaks the target's substitute, it will take damage for the remaining hits. If the user has the Skill Link Ability, this move will always hit five times.",
		accuracy: 85,
	},
	playnice: {
		inherit: true,
		flags: {mirror: 1, bypasssub: 1, metronome: 1, snatch: 1},
	},
	poisonfang: {
		inherit: true,
		secondary: {chance: 30, status: 'tox'},
		shortDesc: "30% chance to badly poison the target.",
	},
	poisongas: {
		inherit: true,
		accuracy: 80,
	},
	poweruppunch: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, snatch: 1},
	},
	protect: {
		inherit: true,
		desc: "The user is protected from most attacks made by other Pokemon during this turn. Star Burst deals 1/2 damage to the user through this protection. The chance of success is halved with each consecutive use.",
		condition: {
			...Base.protect.condition,
			onSourceModifyDamage(damage, source, target, move) {
				if (move.id === 'starburst') return this.chainModify(0.5);
			},
		},
	},
	psychoshift: {
		inherit: true,
		accuracy: 90,
	},
	ragepowder: {
		inherit: true,
		priority: 3,
	},
	recover: {
		inherit: true,
		pp: 10,
	},
	rest: {
		inherit: true,
		pp: 10,
	},
	rocktomb: {
		inherit: true,
		pp: 10,
		accuracy: 80,
	},
	roost: {
		inherit: true,
		pp: 10,
	},
	sacredsword: {
		inherit: true,
		pp: 20,
	},
	scald: {
		inherit: true,
		thawsTarget: false,
		shortDesc: "30% chance to burn the target. Thaws the user.",
	},
	sheercold: {
		inherit: true,
		ohko: true,
		desc: "Deals damage to the target equal to the target's maximum HP. Ignores accuracy and evasiveness modifiers. This move's accuracy is equal to (user's level - target's level + 30)%. Fails if the target is at a higher level. Pokemon with the Sturdy Ability are immune.",
		shortDesc: "OHKOs the target. Fails if user is a lower level.",
	},
	shoreup: {
		inherit: true,
		pp: 10,
	},
	skullbash: {
		inherit: true,
		basePower: 100,
		pp: 15,
	},
	shelltrap: {
		inherit: true,
		target: "scripted",
		condition: {
			duration: 1,
			onStart(pokemon) {
				this.add('-singleturn', pokemon, 'move: Shell Trap');
			},
			onDamagingHit(damage, target, source, move) {
				if (!target.isAlly(source) && move.category === 'Physical') {
					this.effectState.gotHit = true;
					this.effectState.slot = source.getSlot();
				}
			},
			onRedirectTargetPriority: -1,
			onRedirectTarget(target, source, source2, move) {
				if (move.id !== 'shelltrap' || source !== this.effectState.target || !this.effectState.slot) return;
				return this.getAtSlot(this.effectState.slot);
			},
		},
		desc: "The user attacks the last opposing Pokemon to hit it with a physical attack this turn. Fails if no opposing Pokemon has hit the user with a physical attack this turn.",
		shortDesc: "Hits last foe to hit the user with a physical move.",
	},
	slackoff: {
		inherit: true,
		pp: 10,
	},
	soak: {
		inherit: true,
		desc: "Causes the target to become a Water type. Fails if the target is already purely Water type or has the Multitype Ability.",
		accuracy: true,
	},
	softboiled: {
		inherit: true,
		pp: 10,
	},
	sparklingaria: {
		inherit: true,
		target: "normal",
	},
	submission: {
		inherit: true,
		pp: 25,
	},
	swagger: {
		inherit: true,
		accuracy: 90,
	},
	swordsdance: {
		inherit: true,
		pp: 30,
	},
	tailwind: {
		inherit: true,
		pp: 30,
	},
	taunt: {
		inherit: true,
		condition: {
			inherit: true,
			duration: 4,
			onStart(target) {
				this.add('-start', target, 'move: Taunt');
			},
		},
		desc: "Prevents the target from using non-damaging moves for 4 turns, including the turn this move is used.",
		shortDesc: "Target can't use status moves for 4 turns.",
	},
	teleport: {
		inherit: true,
		priority: 0,
		selfSwitch: false,
		onTry: false,
		shortDesc: "Fails when used.",
	},
	thief: {
		inherit: true,
		pp: 10,
	},
	throatchop: {
		inherit: true,
		secondary: undefined,
		volatileStatus: 'throatchop',
		condition: {
			inherit: true,
			duration: 3,
			onBeforeMove: undefined,
			onModifyMove: undefined,
			onRestart() {
				this.effectState.duration = 3;
			},
		},
		desc: "For the next 2 turns, the target cannot select sound-based moves.",
	},
	topsyturvy: {
		inherit: true,
		accuracy: 100,
	},
	trickortreat: {
		inherit: true,
		flags: {protect: 1, allyanim: 1, metronome: 1, snatch: 1},
	},
	venomdrench: {
		inherit: true,
		target: "normal",
		flags: {protect: 1, reflectable: 1, metronome: 1},
	},
	vinewhip: {
		inherit: true,
		pp: 15,
	},
	waterpulse: {
		inherit: true,
		flags: {protect: 1, mirror: 1, distance: 1, metronome: 1},
	},
	watershuriken: {
		inherit: true,
		desc: "Hits two to five times. Has a 1/3 chance each to hit two or three times and a 1/6 chance each to hit four or five times. If one of the hits breaks the target's substitute, it will take damage for the remaining hits. If the user has the Skill Link Ability, this move will always hit five times.",
		category: "Physical",
	},
	watersport: {
		inherit: true,
		pseudoWeather: undefined,
		volatileStatus: 'watersport',
		condition: Gen5.watersport.condition,
		onTry() {
			if (this.getAllActive().some(pokemon => pokemon.volatiles['watersport'])) return false;
		},
		target: "self",
		desc: "While the user is active, all Fire-type attacks used by any active Pokemon have their power multiplied by 0.33. Fails if this effect is already active for any Pokemon.",
		shortDesc: "Weakens Fire-type attacks to 1/3 their power.",
	},
	whirlwind: {
		inherit: true,
		accuracy: 100,
		flags: {reflectable: 1, mirror: 1, bypasssub: 1, allyanim: 1, metronome: 1, noassist: 1, failcopycat: 1, wind: 1, protect: 1},
	},
	wonderroom: {
		inherit: true,
		priority: -7,
	},

	// Additions
	babble: { 
		num: 0, 
		type: "Sound", 
		accuracy: 100, 
		basePower: 45, 
		category: "Special", 
		name: "Babble", 
		pp: 25, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1}, 
		target: "normal",
		shortDesc: "No additional effect.",
	},
	papercut: {
		num: 0, 
		type: "Steel", 
		accuracy: 90, 
		basePower: 30, 
		category: "Physical", 
		name: "Papercut", 
		pp: 20, 
		priority: 0, 
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		basePowerCallback(pokemon, target, move) {
			return move.basePower * (pokemon.volatiles['furycutter']?.multiplier || 1);
		},
		self: {
			volatileStatus: 'furycutter',
		},
		target: "normal",
		shortDesc: "Power doubles with each hit, up to 240.",
	},
	hotchilipepper: { 
		num: 0, 
		type: "Grass", 
		accuracy: 100, 
		basePower: 80, 
		category: "Physical", 
		name: "Hot Chili Pepper", 
		pp: 15, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, metronome: 1},
		target: "normal", 
		secondary: {
			chance: 30,
			status: 'brn',
		},
		desc: "Has a 30% chance to burn the target.",
		shortDesc: "30% chance to burn the target.",
	},
	bremandrhapsody: {
		num: 0,
		isNonstandard: "Custom",
		type: "Sound", 
		accuracy: 100, 
		basePower: 35, 
		category: "Special", 
		name: "Bremand Rhapsody", 
		pp: 10, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
		target: "allAdjacentFoes",
		desc: "No additional effect.",
		shortDesc: "No additional effect. Hits adjacent foes.",
	},
	jetstrike: { 
		num: 0, 
		type: "Sound", 
		accuracy: 100, 
		basePower: 60, 
		category: "Physical", 
		name: "Jet Strike", 
		pp: 20, 
		priority: 3, 
		flags: {contact: 1, protect: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
		target: "normal", 
		desc: "No additional effect.",
		shortDesc: "Nearly always goes first.",
	},
	subwoofer: { 
		num: 0, 
		type: "Sound", 
		accuracy: 100, 
		basePower: 70, 
		category: "Physical", 
		name: "Subwoofer", 
		pp: 20, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
		target: "allAdjacentFoes", 
		secondary: {
			chance: 30,
			volatileStatus: 'flinch',
		},
		desc: "Has a 30% chance to make the target flinch.",
		shortDesc: "30% chance to make the foe(s) flinch.",
	},
	wilddance: { 
		num: 0, 
		type: "Sound", 
		accuracy: 100, 
		basePower: 120, 
		category: "Physical", 
		name: "Wild Dance", 
		pp: 10, 
		priority: 0, 
		flags: {contact: 1, protect: 1, mirror: 1, sound: 1, bypasssub: 1, failinstruct: 1, metronome: 1},
		self: {
			volatileStatus: 'lockedmove',
		},
		onAfterMove(pokemon) {
			if (pokemon.volatiles['lockedmove'] && pokemon.volatiles['lockedmove'].duration === 1) {
				pokemon.removeVolatile('lockedmove');
			}
		},
		target: "randomNormal",
		desc: "The user spends two or three turns locked into this move and becomes confused immediately after its move on the last turn of the effect if it is not already. This move targets an opposing Pokemon at random on each turn. If the user is prevented from moving, is asleep at the beginning of a turn, or the attack is not successful against the target on the first turn of the effect or the second turn of a three-turn effect, the effect ends without causing confusion. If this move is called by Sleep Talk and the user is asleep, the move is used for one turn and does not confuse the user.",
		shortDesc: "Lasts 2-3 turns. Confuses the user afterwards.",
	},
	noiseburst: { 
		num: 0, 
		type: "Sound", 
		accuracy: 90, 
		basePower: 150, 
		category: "Special", 
		name: "Noise Burst", 
		pp: 5, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1, recharge: 1, metronome: 1},
		target: "normal", 
		self: {
			volatileStatus: 'mustrecharge',
		},
		shortDesc: "User cannot move next turn.",
	},
	perfectglare: { 
		num: 0, 
		type: "Normal", 
		accuracy: 90, 
		basePower: 0, 
		category: "Status", 
		name: "Perfect Glare", 
		pp: 20, 
		priority: 1, 
		flags: {protect: 1, reflectable: 1, mirror: 1, metronome: 1},
		target: "normal", 
		status: 'par',
		desc: "Paralyzes the target.",
		shortDesc: "Usually goes first. Paralyzes the target.",
	},
	primalscream: { 
		num: 0, 
		type: "Sound", 
		accuracy: 100, 
		basePower: 80, 
		category: "Special", 
		name: "Primal Scream", 
		pp: 15, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
		target: "allAdjacentFoes",
		secondary: {
			chance: 100,
			boosts: {
				atk: -1,
			},
		},
		desc: "Has a 100% chance to lower the target's Attack by 1 stage.",
		shortDesc: "100% chance to lower the foe(s) Attack by 1.",
	},
	revup: { 
		num: 0, 
		type: "Sound", 
		accuracy: 100, 
		basePower: 60, 
		category: "Physical", 
		name: "Rev Up", 
		pp: 20, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
		target: "normal", 
		secondary: {
			chance: 100,
			self: {
				boosts: {
					spe: 1,
				},
			},
		},
		desc: "Raises the user's Speed by 1 stage.",
		shortDesc: "Raises the user's Speed by 1.",
	},
	sugarrush: { 
		num: 0, 
		type: "Fairy", 
		accuracy: 100, 
		basePower: 120, 
		category: "Physical", 
		name: "Sugar Rush", 
		pp: 15, 
		priority: 0, 
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		target: "normal", 
		recoil: [1, 3],
		desc: "If the target lost HP, the user takes recoil damage equal to 1/3 the HP lost by the target, rounded half up, but not less than 1 HP.",
		shortDesc: "Has 33% recoil.",
	},
	dragonpledge: { // No Added effects found 
		num: 0, 
		type: "Dragon", 
		accuracy: 100, 
		basePower: 80, 
		category: "Special", 
		name: "Dragon Pledge", 
		pp: 10, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, metronome: 1},
		target: "normal", 
		shortDesc: "No additional effect.",
	},
	fairypledge: { // No Added effects found
		num: 0, 
		type: "Fairy", 
		accuracy: 100, 
		basePower: 80, 
		category: "Special", 
		name: "Fairy Pledge", 
		pp: 10, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, metronome: 1},
		target: "normal", 
		shortDesc: "No additional effect.",
	},
	soundpledge: { // No Added effects found 
		num: 0, 
		type: "Sound", 
		accuracy: 100, 
		basePower: 80, 
		category: "Special", 
		name: "Sound Pledge", 
		pp: 10, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
		target: "normal", 
		shortDesc: "No additional effect.",
	},
	frostbite: { 
		num: 0, 
		type: "Ice", 
		accuracy: 100, 
		basePower: 60, 
		category: "Physical", 
		name: "Frostbite", 
		pp: 15, 
		priority: 0, 
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		target: "normal", 
		secondary: {
			chance: 30,
			status: 'par',
		},
		desc: "Has a 30% chance to paralyze the target.",
		shortDesc: "30% chance to paralyze the target.",
	},
	feralclutch: { 
		num: 0, 
		type: "Fairy", 
		accuracy: 100, 
		basePower: 70, 
		category: "Physical", 
		name: "Feral Clutch", 
		pp: 15, 
		priority: 0, 
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		target: "normal", 
		volatileStatus: 'partiallytrapped',
		desc: "Prevents the target from switching for four or five turns (five turns if the user is holding Grip Claw). At the end of each turn, the target loses 1/16 of its maximum HP (1/8 if the user is holding Binding Band), rounded down. The effect ends if the user leaves the field.",
		shortDesc: "Traps and damages the target for 4-5 turns.",
	},
	tidaldragoon: { 
		num: 0, 
		type: "Dragon", 
		accuracy: 100, 
		basePower: 25, 
		category: "Special", 
		name: "Tidal Dragoon", 
		pp: 30, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, pulse: 1},
		target: "normal", 
		multihit: [2, 5],
		desc: "Hits two to five times. Has a 1/3 chance each to hit two or three times and a 1/6 chance each to hit four or five times. If one of the hits breaks the target's substitute, it will take damage for the remaining hits. If the user has the Skill Link Ability, this move will always hit five times.",
		shortDesc: "Hits 2-5 times in one turn.",
	},
	darkeningbolt: { 
		num: 0, 
		type: "Dark", 
		accuracy: 100, 
		basePower: 90, 
		category: "Special", 
		name: "Darkening Bolt", 
		pp: 15, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, metronome: 1},
		target: "normal", 
		secondary: {
			chance: 30,
			boosts: {
				spd: -1,
			},
		},
		desc: "Has a 30% chance to lower the target's Special Defense by 1 stage.",
		shortDesc: "30% chance to lower the target's Sp. Def by 1.",
	},
	hiss: { 
		num: 0, 
		type: "Sound", 
		accuracy: 100, 
		basePower: 0, 
		category: "Status", 
		name: "Hiss", 
		pp: 30, 
		priority: 0, 
		flags: {protect: 1, reflectable: 1, mirror: 1, sound: 1, bypasssub: 1},
		target: "allAdjacentFoes",
		boosts: {spd: -2},
		desc: "Lowers the target's Special Defense by 2 stages.",
		shortDesc: "Lowers the foe(s) Sp. Def by 2.",
	},
	discofever: { 
		num: 0, 
		type: "Sound", 
		accuracy: 100, 
		basePower: 0, 
		category: "Status", 
		name: "Disco Fever", 
		pp: 10, 
		priority: 0, 
		flags: {protect: 1, reflectable: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
		target: "normal", 
		volatileStatus: 'confusion',
		desc: "Causes the target to become confused.",
		shortDesc: "Confuses the target.",
	},
	electroswing: { 
		num: 0, 
		type: "Sound", 
		accuracy: 100, 
		basePower: 0, 
		category: "Status", 
		name: "Electroswing", 
		pp: 10, 
		priority: 0, 
		flags: {protect: 1, reflectable: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
		target: "normal", 
		status: 'par',
		shortDesc: "Paralyzes the target.",
	},
	bluenote: { 
		num: 0, 
		type: "Sound", 
		accuracy: 100, 
		basePower: 0, 
		category: "Status", 
		name: "Blue Note", 
		pp: 10, 
		priority: 0, 
		flags: {protect: 1, reflectable: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
		target: "normal", 
		status: 'slp',
		shortDesc: "Causes the target to fall asleep.",
	},
	creamwhip: { 
		num: 0, 
		type: "Ice", 
		accuracy: 100, 
		basePower: 80, 
		category: "Physical", 
		name: "Cream Whip", 
		pp: 20, 
		priority: 0, 
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		target: "normal", 
		secondary: {
			chance: 100,
			boosts: {
				spe: -1,
			},
		},
		desc: "Has a 100% chance to lower the target's Speed by 1 stage.",
		shortDesc: "100% chance to lower the target's Speed by 1.",
	},
	thunderhammer: { 
		num: 0, 
		type: "Electric", 
		accuracy: 90, 
		basePower: 150, 
		category: "Physical", 
		name: "Thunder Hammer", 
		pp: 5, 
		priority: 0, 
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, recharge: 1},
		target: "normal", 
		self: {
			volatileStatus: 'mustrecharge',
		},
		desc: "If this move is successful, the user must recharge on the following turn and cannot select a move.",
		shortDesc: "User cannot move next turn.",
	},
	voidstar: { 
		num: 0, 
		type: "Ice", 
		accuracy: 100, 
		basePower: 80, 
		category: "Special", 
		name: "Void Star", 
		pp: 10, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, metronome: 1},
		target: "normal", 
		drain: [1, 2],
		desc: "The user recovers 1/2 the HP lost by the target, rounded half up. If Big Root is held by the user, the HP recovered is 1.3× normal, rounded half down.",
		shortDesc: "User recovers 50% of the damage dealt.",
	},
	astrallance: { 
		num: 0, 
		type: "Steel", 
		accuracy: true, 
		basePower: 80, 
		category: "Special", 
		name: "Astral Lance", 
		pp: 10, 
		priority: 0, 
		flags: {protect: 1, mirror: 1, metronome: 1},
		target: "normal", 
		willCrit: true,
		desc: "This move is always a critical hit unless the target is under the effect of Lucky Chant or has the Battle Armor or Shell Armor Abilities. This move does not check accuracy.",
		shortDesc: "Always crits. Does not check accuracy.",
	},
	starburst: {
		num: 0, 
		type: "Fairy", 
		accuracy: 90, 
		basePower: 130, 
		category: "Special", 
		name: "Star Burst", 
		pp: 5, 
		priority: 0, 
		flags: {mirror: 1},
		damageCallback(pokemon, target) {
			const move = this.activeMove!;
			const hit = target.getMoveHitData(move);
			const berry = target.getItem().isBerry;
			const attack = {...move, damageCallback: undefined};
			attack.category = 'Special';
			const special = this.actions.getDamage(pokemon, target, attack, true) || 0;
			const crit = hit.crit;
			attack.category = 'Physical';
			let physical = this.actions.getDamage(pokemon, target, attack, true) || 0;
			if (berry && !target.item) physical = this.modify(physical, 0.5);
			move.category = physical > special ? 'Physical' : 'Special';
			if (move.category === 'Special') hit.crit = crit;
			if (hit.typeMod > 0) this.add('-supereffective', target);
			if (hit.typeMod < 0) this.add('-resisted', target);
			if (hit.crit) this.add('-crit', target);
			return Math.max(special, physical);
		},
		onModifyType(move, pokemon) {
			if (pokemon.species.baseSpecies === 'Trishout') {
				move.type = 'Sound';
				move.flags.sound = 1;
				move.flags.bypasssub = 1;
			} else if (pokemon.species.baseSpecies === 'Shulong') {
				move.type = 'Dragon';
			}
		},
		target: "normal",
		desc: "This move is a physical attack if it would deal more damage that way. Otherwise, it is a special attack. This move is Sound type if the user is a Trishout, Dragon type if the user is a Shulong, and Fairy type otherwise. It deals 1/2 damage to a target that used Protect.",
		shortDesc: "Physical or special, whichever does more damage.",
	},
	firekunai: { 
		num: 0, 
		type: "Fire", 
		accuracy: 95, 
		basePower: 40, 
		category: "Physical", 
		name: "Fire Kunai", 
		pp: 10, 
		priority: 1, 
		flags: {contact: 1, protect: 1, mirror: 1, defrost: 1, metronome: 1},
		target: "normal", 
		willCrit: true,
		desc: "This move is always a critical hit unless the target is under the effect of Lucky Chant or has the Battle Armor or Shell Armor Abilities. If the user is frozen, it thaws out before using this move.",
		shortDesc: "Usually goes first. Always crits. Thaws user.",
	},
	xtransform: {
		num: 0, 
		type: "Normal", 
		accuracy: true, 
		basePower: 0, 
		category: "Status", 
		name: "X Transform", 
		pp: 10, 
		priority: 0, 
		flags: {allyanim: 1, failencore: 1, noassist: 1, failcopycat: 1, failmimic: 1, failinstruct: 1},
		target: "self",
		onHit(pokemon, source, move) {
			if (pokemon.transformed) return false;
			let species = this.sample([
				'elekidx', 'electabuzzx', 'electaburst', 'spiritombx', 'carvanhax', 'sharpedox', 'pyukumukux', 'pikachux',
				'joltikx', 'galvantulax', 'smearglex', 'chientilly', 'gastlyx', 'haunterx', 'gengarx', 'yamaskx', 'cofagrigusx',
				'ponytax', 'rapidashx', 'cacneax', 'cacturnex', 'swirlixx', 'slurpuffx', 'budewx', 'roseliax', 'roseradex',
				'mareaniex', 'toxapexx', 'greninjax', 'aegislashx', 'tapufinix', 'tapulelex', 'tapukokox', 'tapubulux',
				'dragaliskx', 'shyleonx', 'trishoutx', 'shulongx',
			]);
			if (species === 'pikachux' && this.randomChance(1, 2)) species = 'pikachufx';
			if (!pokemon.formeChange(species, move)) return false;
			pokemon.transformed = true;
			pokemon.removeVolatile('disable');
			const stats = this.spreadModify(pokemon.species.baseStats, {
				...pokemon.set,
				nature: this.sample(this.dex.natures.all()).name,
				evs: {hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0},
				ivs: {hp: 0, atk: this.random(32), def: this.random(32), spa: this.random(32), spd: this.random(32), spe: this.random(32)},
			});
			let stat: StatIDExceptHP;
			for (stat in pokemon.storedStats) pokemon.storedStats[stat] = stats[stat];
			const moves = [];
			const learnset = this.dex.species.getLearnsetData(pokemon.species.id).learnset!;
			for (const id in learnset) {
				let level = 0;
				for (const method of learnset[id as IDEntry]) {
					if (method[1] !== 'L') continue;
					const learned = Number(method.slice(2));
					if (learned <= pokemon.level && learned > level) level = learned;
				}
				if (level) moves.push({id, level});
			}
			moves.sort((a, b) => a.level - b.level);
			pokemon.moveSlots = [];
			for (const slot of moves.slice(-4)) {
				const learned = this.dex.moves.get(slot.id);
				const pp = Math.min(learned.pp, 5);
				pokemon.moveSlots.push({
					move: learned.name, id: learned.id, pp, maxpp: pp, target: learned.target, disabled: false, used: false, virtual: true,
				});
			}
		},
		desc: "The user transforms into a random X Pokemon of the same level. The user retains its HP, Ability, and stat changes and gains the last four moves that Pokemon would have learned by leveling up, with up to 5 PP each.",
		shortDesc: "Transforms into a random X Pokemon.",
	},
	acidrain: {
		num: 0, 
		type: "Water", 
		accuracy: true, 
		basePower: 0, 
		category: "Status", 
		name: "Acid Rain", 
		pp: 10, 
		priority: 0, 
		flags: {mirror: 1, metronome: 1},
		target: "all",
		pseudoWeather: 'acidrain',
		desc: "At the end of each turn, each active Pokemon loses 1/10 of its maximum HP, rounded down, unless it is a Water- or Poison-type Pokemon. This effect lasts until a Pokemon successfully uses Defog.",
		shortDesc: "Damages all but Water and Poison types each turn.",
	},
	dragonendurance: {
		num: 0, 
		type: "Dragon", 
		accuracy: true, 
		basePower: 0, 
		category: "Status", 
		name: "Dragon Endurance", 
		pp: 15, 
		priority: 0, 
		flags: {metronome: 1},
		volatileStatus: 'dragonendurance',
		condition: {
			duration: 5,
			noCopy: true,
			onStart(pokemon) {
				this.add('-start', pokemon, 'move: Dragon Endurance');
			},
			onRestart() {
				this.effectState.duration = 5;
			},
			onAnyModifyDamage(damage, source, target, move) {
				if (!['Electric', 'Fire', 'Water', 'Grass'].includes(move.type)) return;
				if (target.side.allies().find(p => p.volatiles['dragonendurance']) === this.effectState.target) {
					return this.chainModify(0.5);
				}
			},
			onEnd(pokemon) {
				this.add('-end', pokemon, 'move: Dragon Endurance');
			},
		},
		target: "self",
		desc: "For 5 turns or until the user leaves the field, damage to the user and its allies from Electric-, Fire-, Water-, and Grass-type attacks is halved.",
		shortDesc: "Halves Electric/Fire/Water/Grass damage for 5 turns.",
	},
	velvetscales: {
		num: 0, 
		type: "Dragon", 
		accuracy: true, 
		basePower: 0, 
		category: "Status", 
		name: "Velvet Scales", 
		pp: 20, 
		priority: 0, 
		flags: {reflectable: 1, metronome: 1},
		target: "foeSide",
		sideCondition: 'velvetscales',
		condition: {
			// this is a side condition
			onSideStart(side) {
				this.add('-sidestart', side, 'move: Velvet Scales');
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasItem('heavydutyboots') || pokemon.hasAbility('magicguard')) return;
				this.add('-activate', pokemon, 'move: Velvet Scales');
				const def = pokemon.storedStats.def;
				const spd = pokemon.storedStats.spd;
				if (def < spd || (def === spd && this.randomChance(1, 2))) {
					this.boost({def: -1}, pokemon, pokemon.side.foe.active[0], this.dex.getActiveMove('velvetscales'));
				} else {
					this.boost({spd: -1}, pokemon, pokemon.side.foe.active[0], this.dex.getActiveMove('velvetscales'));
				}
			},
		},
		desc: "Sets up a hazard on the opposing side of the field. Each time an opposing Pokemon switches in, its Defense or Special Defense is lowered by 1 stage, whichever is lower. If the two stats are equal, one is chosen at random. Pokemon with the Magic Guard Ability or holding Heavy-Duty Boots are unaffected. Fails if the effect is already active on the opposing side. This effect can be removed by Defog or by a Pokemon on that side using Rapid Spin.",
		shortDesc: "Lowers foes' weaker defense by 1 on switch-in.",
	},
	hawthorns: {
		num: 0, 
		type: "Grass", 
		accuracy: true, 
		basePower: 0, 
		category: "Status", 
		name: "Hawthorns", 
		pp: 15, 
		priority: 0, 
		flags: {mirror: 1, metronome: 1},
		target: "allySide", 
		sideCondition: 'hawthorns',
		condition: {
			// this is a side condition
			onSideStart(side) {
				this.add('-sidestart', side, 'move: Hawthorns');
			},
			onResidualOrder: 6,
			onResidualSubOrder: 4,
			onResidual(pokemon) {
				const heal = Math.floor(pokemon.baseMaxhp / 10);
				this.heal(pokemon.hasItem('bigroot') ? Math.floor(heal * 1.3) : heal, pokemon);
			},
		},
		desc: "At the end of each turn, each active Pokemon on the user's side of the field recovers 1/10 of its maximum HP, rounded down. If a Pokemon is holding Big Root, the HP recovered is 1.3× normal, rounded down.",
		shortDesc: "Allies recover 1/10 of their max HP each turn.",
	},
	scorchedashes: {
		num: 0, 
		type: "Fire", 
		accuracy: true, 
		basePower: 0, 
		category: "Status", 
		name: "Scorched Ashes", 
		pp: 20, 
		priority: 0, 
		flags: {reflectable: 1, metronome: 1},
		target: "foeSide", 
		sideCondition: 'scorchedashes',
		condition: {
			// this is a side condition
			onSideStart(side) {
				this.add('-sidestart', side, 'move: Scorched Ashes');
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasItem('heavydutyboots') || pokemon.hasAbility('magicguard')) return;
				this.add('-activate', pokemon, 'move: Scorched Ashes');
				const atk = pokemon.storedStats.atk;
				const spa = pokemon.storedStats.spa;
				if (atk > spa || (atk === spa && this.randomChance(1, 2))) {
					this.boost({atk: -1}, pokemon, pokemon.side.foe.active[0], this.dex.getActiveMove('scorchedashes'));
				} else {
					this.boost({spa: -1}, pokemon, pokemon.side.foe.active[0], this.dex.getActiveMove('scorchedashes'));
				}
			},
		},
		desc: "Sets up a hazard on the opposing side of the field. Each time an opposing Pokemon switches in, its Attack or Special Attack is lowered by 1 stage, whichever is higher. If the two stats are equal, one is chosen at random. Pokemon with the Magic Guard Ability or holding Heavy-Duty Boots are unaffected. Fails if the effect is already active on the opposing side. This effect can be removed by Defog or by a Pokemon on that side using Rapid Spin.",
		shortDesc: "Lowers foes' higher attacking stat by 1 on switch-in.",
	},
	benevolence: {
		num: 0, 
		type: "Fairy", 
		accuracy: true, 
		basePower: 0, 
		category: "Status", 
		name: "Benevolence", 
		pp: 15, 
		priority: 0, 
		flags: {mirror: 1, metronome: 1},
		target: "allySide", 
		sideCondition: 'benevolence',
		condition: {
			durationCallback() {
				return this.random(3, 6);
			},
			onTryHealPriority: 1,
			onTryHeal(damage) {
				return Math.floor(damage * 1.5);
			},
			onSideStart(side) {
				this.add('-sidestart', side, 'move: Benevolence');
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 2,
			onSideEnd(side) {
				this.add('-sideend', side, 'move: Benevolence');
			},
		},
		desc: "For 3 to 5 turns, the amount of HP restored by the user and its allies is multiplied by 1.5, rounded down. Fails if the effect is already active on the user's side of the field.",
		shortDesc: "For 3-5 turns, allies recover 1.5× as much HP.",
	},
	cheering: {
		num: 0, 
		type: "Sound", 
		accuracy: true, 
		basePower: 0, 
		category: "Status", 
		name: "Cheering", 
		pp: 10, 
		priority: 4, 
		flags: {mirror: 1, metronome: 1, sound: 1, bypasssub: 1},
		target: "adjacentAlly",
		volatileStatus: 'cheering',
		condition: {
			duration: 1,
			onStart(pokemon) {
				this.add('-activate', pokemon, 'move: Cheering');
			},
			onModifyPriority(priority) {
				return priority + 2;
			},
		},
		shortDesc: "Raises ally's move priority by 2 this turn.",
	},
	magicwall: {
		num: 0, 
		type: "Fairy", 
		accuracy: true, 
		basePower: 0, 
		category: "Status", 
		name: "Magic Wall", 
		pp: 15, 
		priority: 0, 
		flags: {metronome: 1},
		volatileStatus: 'magicwall',
		condition: {
			duration: 5,
			noCopy: true,
			onStart(pokemon) {
				this.add('-start', pokemon, 'move: Magic Wall');
			},
			onRestart() {
				this.effectState.duration = 5;
			},
			onAnyModifyDamage(damage, source, target, move) {
				if (!['Dragon', 'Fighting', 'Bug', 'Dark'].includes(move.type)) return;
				if (target.side.allies().find(p => p.volatiles['magicwall']) === this.effectState.target) {
					return this.chainModify(0.5);
				}
			},
			onEnd(pokemon) {
				this.add('-end', pokemon, 'move: Magic Wall');
			},
		},
		target: "self",
		desc: "For 5 turns or until the user leaves the field, damage to the user and its allies from Dragon-, Fighting-, Bug-, and Dark-type attacks is halved.",
		shortDesc: "Halves Dragon/Fighting/Bug/Dark damage for 5 turns.",
	},
	soundbarrier: {
		num: 0, 
		type: "Sound", 
		accuracy: true, 
		basePower: 0, 
		category: "Status", 
		name: "Sound Barrier", 
		pp: 15, 
		priority: 0, 
		flags: {sound: 1, bypasssub: 1, metronome: 1},
		volatileStatus: 'soundbarrier',
		condition: {
			duration: 5,
			noCopy: true,
			onStart(pokemon) {
				this.add('-start', pokemon, 'move: Sound Barrier');
			},
			onRestart() {
				this.effectState.duration = 5;
			},
			onAnyModifyDamage(damage, source, target, move) {
				if (!['Flying', 'Water', 'Fairy'].includes(move.type)) return;
				if (target.side.allies().find(p => p.volatiles['soundbarrier']) === this.effectState.target) {
					return this.chainModify(0.5);
				}
			},
			onEnd(pokemon) {
				this.add('-end', pokemon, 'move: Sound Barrier');
			},
		},
		target: "self",
		desc: "For 5 turns or until the user leaves the field, damage to the user and its allies from Flying-, Water-, and Fairy-type attacks is halved.",
		shortDesc: "Halves Flying/Water/Fairy damage for 5 turns.",
	},
	flavortest: {
		num: 0, 
		type: "Fairy", 
		accuracy: 100, 
		basePower: 100, 
		category: "Physical", 
		name: "Flavor Test", 
		pp: 10, 
		priority: 0, 
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onEffectiveness(typeMod, target, type, move) {
			return typeMod + this.dex.getEffectiveness('Ice', type);
		},
		onAfterHit(target, source) {
			const heal = Math.floor((source.lastDamage + 1) / 10);
			this.heal(heal, source, target, 'drain');
		},
		target: "normal",
		desc: "This move combines Ice in its type effectiveness against the target. The user recovers 1/10 of the HP lost by the target. Damage doubles and no accuracy check is done if the target has used Minimize while active.",
		shortDesc: "Combines Ice effectiveness. Drains 10% of damage.",
	},
	divinejudgement: {
		num: 0,
		isNonstandard: "Custom",
		type: "Normal", 
		accuracy: 100, 
		basePower: 255, 
		category: "Special", 
		name: "Divine Judgement", 
		pp: 10, 
		priority: 0, 
		flags: {allyanim: 1, metronome: 1, futuremove: 1},
		target: "normal", 
		onTry(source, target) {
			if (!target.side.addSlotCondition(target, 'futuremove')) return false;
			Object.assign(target.side.slotConditions[target.position]['futuremove'], {
				duration: 3,
				move: 'divinejudgement',
				source: source,
				moveData: {
					id: 'divinejudgement',
					name: "Divine Judgement",
					accuracy: 100,
					basePower: 255,
					category: "Special",
					priority: 0,
					flags: {allyanim: 1, metronome: 1, futuremove: 1},
					ignoreImmunity: false,
					effectType: 'Move',
					type: 'Normal',
				},
			});
			this.add('-start', source, 'move: Future Sight');
			return this.NOT_FAIL;
		},
		desc: "Deals damage two turns after this move is used. At the end of that turn, the damage is calculated at that time and dealt to the Pokemon at the position the target had when the move was used. If the user is no longer active at the time, damage is calculated based on the user's natural Special Attack stat, types, and level, with no boosts from its held item or Ability. Fails if this move, Doom Desire, or Future Sight is already in effect for the target's position.",
		shortDesc: "Hits two turns after being used.",
	},
	elepunch: {
		num: 0, 
		type: "Normal", 
		accuracy: 100, 
		basePower: 85, 
		category: "Physical", 
		name: "Elepunch", 
		pp: 10, 
		priority: 0, 
		flags: {contact: 1, protect: 1, mirror: 1, punch: 1, metronome: 1},
		onModifyType(move, pokemon, target) {
			if (pokemon.ignoringItem()) return;
			switch (pokemon.item) {
				case 'smoothrock':
					move.type = 'Electric';
					break;
				case 'heatrock':
					move.type = 'Fire';
					break;
				case 'icyrock':
					move.type = 'Ice';
					break;
				case 'damprock':
					move.type = 'Water';
					break;
				case 'kingsrock':
					move.type = 'Rock';
					break;
				default:
					move.type = 'Normal';
				}
		},
		target: "normal", 
		desc: "This move's type depends on the user's held item. It is Electric type with Smooth Rock, Fire type with Heat Rock, Water type with Damp Rock, Ice type with Icy Rock, Rock type with King's Rock, and Normal type otherwise.",
		shortDesc: "Type varies based on the held item.",
	},
	abguillotine: {
		num: 0,
		isNonstandard: "Custom",
		accuracy: 100,
		alwaysHit: true,
		basePower: 0,
		category: "Physical",
		name: "ABGuillotine",
		pp: 20,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1},
		damageCallback(pokemon, target) {
			return target.maxhp;
		},
		target: "normal",
		type: "Steel",
		shortDesc: "Deals damage equal to the target's max HP.",
	},
};

const moves = new Set(Object.values(Learnsets).flatMap(entry => Object.keys(entry.learnset || {})));
for (const key in Base) {
	const id = key as keyof typeof Base;
	if (!Moves[id]) Moves[id] = {inherit: true};
	Moves[id].isNonstandard = moves.has(id) || id.startsWith('hiddenpower') || id === 'struggle' ? null : "Custom";
}
