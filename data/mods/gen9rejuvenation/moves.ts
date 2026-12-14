import { Abilities as BaseAbilities } from '../../abilities';
import { Moves as BaseMoves } from '../../moves';

const {Dex} = require('../../../sim/dex');
export const ModMoves: import('../../../sim/dex-moves').ModdedMoveDataTable = {
	// Modded
	acupressure: {
		inherit: true,
		flags: {metronome: 1, bypasssub: 1},
	},
	afteryou: {
		inherit: true,
		flags: {bypasssub: 1, allyanim: 1, protect: 1},
	},
	appleacid: {
		inherit: true,
		basePower: 90,
	},
	astralbarrage: {
		inherit: true,
		basePower: 110,
	},
	aurawheel: {
		inherit: true,
		flags: {protect: 1, mirror: 1, contact: 1, nosketch: 1},
	},
	banefulbunker: {
		inherit: true,
		pp: 5,
	},
	beakblast: {
		inherit: true,
		basePower: 120,
		pp: 5,
	},
	behemothbash: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1},
	},
	behemothblade: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, slicing: 1},
	},
	bloodmoon: {
		inherit: true,
		basePower: 130,
	},
	bonerush: {
		inherit: true,
		basePower: 30,
	},
	burningbulwark: {
		inherit: true,
		flags: {noassist: 1, failcopycat: 1},
		zMove: {boost: {def: 1}},
	},
	celebrate: {
		inherit: true,
		flags: {nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1, failencore: 1},
	},
	chillyreception: {
		inherit: true,
		zMove: {effect: 'healreplacement'},
	},
	coaching: {
		inherit: true,
		flags: {bypasssub: 1, allyanim: 1, metronome: 1, mirror: 1},
		zMove: {boost: {atk: 1}},
	},
	comeuppance: {
		inherit: true,
		flags: {protect: 1, mirror: 1, failmefirst: 1, failcopycat: 1, noassist: 1},
	},
	copycat: {
		inherit: true,
		flags: {failencore: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
	},
	corrosivegas: {
		inherit: true,
		isNonstandard: null,
		accuracy: true,
		zMove: {boost: {spd: 1}},
	},
	courtchange: {
		inherit: true,
		accuracy: true,
		zMove: {effect: 'clearnegativeboost'},
	},
	crabhammer: {
		inherit: true,
		accuracy: 95,
	},
	crushclaw: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
	},
	decorate: {
		inherit: true,
		zMove: {effect: 'heal'},
	},
	direclaw: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
		secondary: {...BaseMoves.direclaw.secondary, chance: 30},
	},
	doodle: {
		inherit: true,
		flags: {metronome: 1},
		zMove: {effect: 'clearnegativeboost'},
	},
	doomdesire: {
		inherit: true,
		accuracy: true,
	},
	doubleshock: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, punch: 1},
	},
	dragonascent: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, distance: 1, metronome: 1},
	},
	dragoncheer: {
		inherit: true,
		flags: {bypasssub: 1, allyanim: 1, metronome: 1, sound: 1},
		zMove: {boost: {accuracy: 1}},
	},
	dragonclaw: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
	},
	dragondarts: {
		inherit: true,
		zMove: {basePower: 180},
	},
	dragonhammer: {
		inherit: true,
		basePower: 100,
	},
	dualwingbeat: {
		inherit: true,
		zMove: {basePower: 160},
	},
	dynamaxcannon: {
		inherit: true,
		flags: {protect: 1, noparentalbond: 1, mirror: 1},
	},
	eeriespell: {
		inherit: true,
		pp: 10,
	},
	feint: {
		inherit: true,
		flags: {mirror: 1, noassist: 1, failcopycat: 1, failmefirst: 1},
	},
	filletaway: {
		inherit: true,
		zMove: {effect: 'heal'},
	},
	finalgambit: {
		inherit: true,
		flags: {protect: 1, metronome: 1, noparentalbond: 1, contact: 1},
		zMove: {basePower: 100},
	},
	firelash: {
		inherit: true,
		basePower: 90,
	},
	firstimpression: {
		inherit: true,
		basePower: 100,
	},
	futuresight: {
		inherit: true,
		accuracy: true,
	},
	gravapple: {
		inherit: true,
		basePower: 90,
	},
	gyroball: {
		inherit: true,
		basePowerCallback(pokemon, target) {
			return this.clampIntRange(Math.floor(25 * target.getStat('spe') / pokemon.getStat('spe')), 1, 150);
		},
		desc: "Power is 25 times the target's Speed divided by the user's Speed, rounded down, from 1 to 150.",
	},
	hardpress: {
		inherit: true,
		zMove: {basePower: 180},
	},
	holdhands: {
		inherit: true,
		isNonstandard: null,
		flags: {bypasssub: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1, failencore: 1},
	},
	howl: {
		inherit: true,
		flags: {snatch: 1, sound: 1, metronome: 1, bypasssub: 1},
	},
	hydrosteam: {
		inherit: true,
		pp: 5,
		flags: {protect: 1, mirror: 1, metronome: 1},
		thawsTarget: false,
	},
	hyperdrill: {
		inherit: true,
		basePower: 120,
	},
	infestation: {
		inherit: true,
		pp: 35,
	},
	ironhead: {
		inherit: true,
		secondary: {...BaseMoves.ironhead.secondary, chance: 20},
	},
	junglehealing: {
		inherit: true,
		flags: {heal: 1, bypasssub: 1, allyanim: 1, snatch: 1},
		zMove: {effect: 'clearnegativeboost'},
	},
	lifedew: {
		inherit: true,
		zMove: {effect: 'heal'},
	},
	lightthatburnsthesky: {
		inherit: true,
		onModifyMove(move, pokemon, target) {
			ModMoves.photongeyser.onModifyMove!.call(this, move, pokemon, target);
		},
		desc: "Uses the higher of the user's Attack and Special Attack. Ignores the target's Ability.",
	},
	magicpowder: {
		inherit: true,
		zMove: {boost: {spa: 1}},
	},
	magmastorm: {
		inherit: true,
		basePower: 120,
	},
	makeitrain: {
		inherit: true,
		accuracy: 95,
	},
	metalclaw: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
	},
	milkdrink: {
		inherit: true,
		flags: {snatch: 1, heal: 1, metronome: 1, bypasssub: 1},
		target: "adjacentAllyOrSelf",
	},
	mirrorcoat: {
		inherit: true,
		flags: {protect: 1, failmefirst: 1, noassist: 1, failcopycat: 1},
	},
	moonblast: {
		inherit: true,
		secondary: {...BaseMoves.moonblast.secondary, chance: 10},
	},
	mountaingale: {
		inherit: true,
		basePower: 120,
	},
	nightdaze: {
		inherit: true,
		basePower: 90,
	},
	nightslash: {
		inherit: true,
		pp: 20,
	},
	noretreat: {
		inherit: true,
		zMove: {effect: 'clearnegativeboost'},
	},
	orderup: {
		inherit: true,
		flags: {protect: 1, mirror: 1},
	},
	originpulse: {
		inherit: true,
		flags: {protect: 1, mirror: 1, pulse: 1, metronome: 1},
	},
	photongeyser: {
		inherit: true,
		onModifyMove(move, pokemon, target) {
			const checkDefense = ['shellsidearm', 'superumdmove', 'unleashedpower', 'blindingspeed'].includes(move.id) ||
				(this.field.isBattlefield('deuxfinalisfield') && ['judgment', 'multipulse', 'multiattack', 'technoblast'].includes(move.id));
			const unaware = checkDefense && target?.hasAbility('unaware') && !this.suppressingAbility(target);
			const effect = this.field.isBattlefield('glitchfield') ? this.field.getBattlefield() : move;
			let atk = this.runEvent('ModifyAtk', pokemon, target, effect, pokemon.getStat('atk', unaware, true));
			let spa = this.runEvent('ModifySpA', pokemon, target, effect, pokemon.getStat('spa', unaware, true));
			if (this.field.isBattlefield('glitchfield')) spa = Math.max(spa, pokemon.getStat('spd', unaware));
			if (pokemon.hasAbility('flareboost') && !this.field.isBattlefield('frozendimensionalfield') &&
				(pokemon.status === 'brn' || this.field.isBattlefield(['volcanicfield', 'infernalfield']))) spa *= 1.5;
			for (const ally of pokemon.allies()) {
				if (ally.hasAbility('battery')) spa *= !this.field.battlefield && this.field.isTerrain('electricterrain') ? 1.5 : 1.3;
			}
			if (checkDefense && target) {
				let def = this.runEvent('ModifyDef', target, pokemon, effect, target.getStat('def', pokemon.hasAbility('unaware'), true));
				let spd = this.runEvent('ModifySpD', target, pokemon, effect, target.getStat('spd', pokemon.hasAbility('unaware'), true));
				if (this.field.isBattlefield('glitchfield')) {
					spd = Math.max(spd, this.runEvent('ModifySpA', target, pokemon, effect, target.getStat('spa', pokemon.hasAbility('unaware'), true)));
				}
				if (['shellsidearm', 'superumdmove'].includes(move.id)) {
					if (pokemon.hasAbility('toughclaws')) atk *= 1.3;
					if (target.hasAbility('fluffy') && !this.suppressingAbility(target)) def *= 2;
				}
				if (target.hasAbility('icescales') && !this.suppressingAbility(target)) spd *= 2;
				atk -= def;
				spa -= spd;
			}
			move.category = atk > spa ? 'Physical' : 'Special';
		},
		shortDesc: "Uses the higher attacking stat. Ignores the target's Ability.",
		desc: "Uses the higher of the user's Attack and Special Attack. Ignores the target's Ability.",
	},
	populationbomb: {
		inherit: true,
		zMove: {basePower: 200},
	},
	powershift: {
		inherit: true,
		zMove: {boost: {atk: 1}},
	},
	precipiceblades: {
		inherit: true,
		flags: {protect: 1, mirror: 1, nonsky: 1, metronome: 1},
	},
	protect: {
		inherit: true,
		pp: 5,
	},
	psyshieldbash: {
		inherit: true,
		basePower: 90,
	},
	ragingfury: {
		inherit: true,
		flags: {protect: 1, mirror: 1, failinstruct: 1},
		target: "normal",
	},
	revelationdance: {
		inherit: true,
		basePower: 100,
	},
	revivalblessing: {
		inherit: true,
		flags: {heal: 1, nosketch: 1, failcopycat: 1, noassist: 1, nosleeptalk: 1, failinstruct: 1, failencore: 1},
		zMove: {effect: 'heal'},
	},
	sandsearstorm: {
		inherit: true,
		thawsTarget: true,
	},
	sandstorm: {
		inherit: true,
		pp: 5,
	},
	scorchingsands: {
		inherit: true,
		pp: 15,
	},
	shadowclaw: {
		inherit: true,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, slicing: 1},
	},
	shedtail: {
		inherit: true,
		zMove: {effect: 'heal'},
	},
	silktrap: {
		inherit: true,
		flags: {failcopycat: 1, noassist: 1},
		zMove: {boost: {def: 1}},
	},
	slash: {
		inherit: true,
		basePower: 80,
	},
	sleeptalk: {
		inherit: true,
		flags: {failencore: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1, nosketch: 1},
	},
	snipeshot: {
		inherit: true,
		basePower: 85,
	},
	shellsidearm: {
		inherit: true,
		onModifyMove(move, pokemon, target) {
			ModMoves.photongeyser.onModifyMove!.call(this, move, pokemon, target);
			if (move.category === 'Physical') move.flags.contact = 1;
		},
		shortDesc: "Uses the stronger category. 20% chance to poison.",
		desc: "Uses Attack minus the target's Defense or Special Attack minus its Special Defense, whichever is greater. Ties use Special Attack. Makes contact if physical. Has a 20% chance to poison the target.",
	},
	snowscape: {
		inherit: true,
		pp: 5,
		flags: {metronome: 1},
		zMove: {boost: {spe: 1}},
	},
	spicyextract: {
		inherit: true,
		zMove: {boost: {atk: 1}},
	},
	spikyshield: {
		inherit: true,
		pp: 5,
	},
	spinout: {
		inherit: true,
		pp: 10,
	},
	spiritshackle: {
		inherit: true,
		basePower: 90,
	},
	springtidestorm: {
		inherit: true,
		flags: {protect: 1, mirror: 1, wind: 1, metronome: 1},
	},
	stoneaxe: {
		inherit: true,
		critRatio: 2,
	},
	strengthsap: {
		inherit: true,
		pp: 5,
	},
	stuffcheeks: {
		inherit: true,
		zMove: {boost: {atk: 1, def: 1, spa: 1, spd: 1, spe: 1}},
	},
	syrupbomb: {
		inherit: true,
		accuracy: 90,
	},
	tarshot: {
		inherit: true,
		zMove: {boost: {spa: 2}},
	},
	teatime: {
		inherit: true,
		zMove: {boost: {atk: 1, def: 1, spa: 1, spd: 1, spe: 1}},
	},
	terablast: {
		inherit: true,
		pp: 5,
		onModifyType(move, pokemon) {
			move.type = pokemon.terastallized || pokemon.getTypes()[0];
		},
		onModifyMove(move, pokemon, target) {
			ModMoves.photongeyser.onModifyMove!.call(this, move, pokemon, target);
			if (pokemon.terastallized === 'Stellar') move.self = {boosts: {atk: -1, spa: -1}};
		},
		shortDesc: "Uses the user's primary type and higher attacking stat.",
		desc: "Uses the user's primary type, or its Tera type when Terastallized. Uses the higher attacking stat. Stellar Tera raises power to 100 and lowers Attack and Special Attack by 1 stage.",
	},
	terastarstorm: {
		inherit: true,
		flags: {protect: 1, mirror: 1, nosketch: 1},
		onModifyMove(move, pokemon, target) {
			if (pokemon.species.id !== 'terapagosstellar') return;
			move.target = 'allAdjacentFoes';
			ModMoves.photongeyser.onModifyMove!.call(this, move, pokemon, target);
		},
	},
	tidyup: {
		inherit: true,
		pp: 20,
		zMove: {effect: 'clearnegativeboost'},
	},
	tripleaxel: {
		inherit: true,
		pp: 20,
		zMove: {basePower: 190},
	},
	tripledive: {
		inherit: true,
		basePower: 35,
		zMove: {basePower: 175},
	},
	tropkick: {
		inherit: true,
		basePower: 85,
	},
	twinbeam: {
		inherit: true,
		zMove: {basePower: 160},
	},
	uproar: {
		inherit: true,
		flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1, metronome: 1},
	},
	victorydance: {
		inherit: true,
		flags: {snatch: 1, dance: 1, metronome: 1, mirror: 1},
		zMove: {effect: 'clearnegativeboost'},
	},
	camouflage: {
		inherit: true,
		isNonstandard: null,
	},
	naturepower: {
		inherit: true,
		isNonstandard: null,
		flags: {failencore: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
		desc: "Calls a move based on the field, or on the terrain if it is the only field effect. Calls Tri Attack by default.",
		shortDesc: "Calls a move based on the terrain or field.",
	},
	secretpower: {
		inherit: true,
		isNonstandard: null,
	},
	terrainpulse: {
		inherit: true,
		desc: "Doubles in power and takes the type of the active terrain or, if there is none, the battlefield.",
		shortDesc: "Terrain or field sets its type and doubles power.",
	},
	shelter: {
		inherit: true,
		zMove: {boost: {spd: 1}},
	},
	multiattack: {
		inherit: true,
		isNonstandard: null,
		zMove: {basePower: 190},
		onModifyMove(move, pokemon, target) {
			if (!target || pokemon.species.baseSpecies !== 'Silvally' || !pokemon.hasAbility('silvallycrest')) return;
			ModMoves.photongeyser.onModifyMove!.call(this, move, pokemon, target);
		},
	},
	spitup: {
		inherit: true,
		onAfterMove(pokemon) {
			if (pokemon.species.id === 'swalot' && pokemon.hasItem('swalotcrest') && !pokemon.moveThisTurnResult) return;
			pokemon.removeVolatile('stockpile');
		},
	},
	belch: {
		inherit: true,
		flags: {protect: 1, failmefirst: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1, mirror: 1},
		onDisableMove(pokemon) {
			if (pokemon.species.id === 'swalot' && pokemon.hasItem('swalotcrest')) return;
			if (!pokemon.ateBerry) pokemon.disableMove('belch');
		},
		onTry(source) {
			return source.ateBerry || (source.species.id === 'swalot' && source.hasItem('swalotcrest'));
		},
		onAfterMove(source, target) {
			if (source.species.id !== 'swalot' || !source.hasItem('swalotcrest') || !source.moveThisTurnResult) return;
			if (!target?.hp) target = source.adjacentFoes()[0];
			if (target && this.actions.useMove('spitup', source, {target})) source.removeVolatile('stockpile');
		},
	},
	defog: {
		inherit: true,
		onHit(target, source, move) {
			let success = false;
			if (!target.volatiles['substitute'] || move.infiltrates) success = !!this.boost({ evasion: -1 });
			const removeAll = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge'];
			for (const targetCondition of ['reflect', 'lightscreen', 'auroraveil', 'safeguard', 'mist', ...removeAll]) {
				if (target.side.removeSideCondition(targetCondition)) {
					if (!removeAll.includes(targetCondition)) continue;
					this.add('-sideend', target.side, this.dex.conditions.get(targetCondition).name, '[from] move: Defog', `[of] ${source}`);
					success = true;
				}
			}
			for (const sideCondition of removeAll) {
				if (source.side.removeSideCondition(sideCondition)) {
					this.add('-sideend', source.side, this.dex.conditions.get(sideCondition).name, '[from] move: Defog', `[of] ${source}`);
					success = true;
				}
			}
			this.field.clearTerrain();
			if (target.side.removeSideCondition('arenitewall')) success = true;
			return success;
		},
	},
	plasmafists: {
		inherit: true,
		isNonstandard: null,
	},
	iondeluge: {
		inherit: true,
		isNonstandard: null,
	},
	dive: {
		inherit: true,
		onTryMove(attacker, defender, move) {
			if (attacker.removeVolatile(move.id)) {
				return;
			}
			if (attacker.hasAbility('gulpmissile') && attacker.species.name === 'Cramorant' && !attacker.transformed) {
				var forme = attacker.hp <= attacker.maxhp / 2 ? 'cramorantgorging' : 'cramorantgulping';
				attacker.formeChange(forme, move);
			}
			this.add('-prepare', attacker, move.name);
			if (!this.runEvent('ChargeMove', attacker, defender, move)) {
				return;
			}
			attacker.addVolatile('twoturnmove', defender);
			return null;
		},
	},
	magnetrise: {
		inherit: true,
		condition: {
			duration: 5,
			durationCallback(target, source, effect) {
				return 5;
			},
			onStart(target) {
				this.add('-start', target, 'Magnet Rise');
			},
			onImmunity(type) {
				if (type === 'Ground') return false;
			},
			onResidualOrder: 18,
			onEnd(target) {
				this.add('-end', target, 'Magnet Rise');
			},
		},
	},
	electrify: {
		inherit: true,
		isNonstandard: null,
	},
	magneticflux: {
		inherit: true,
		onHitSide(side, source, move) {
			const targets = side.allies().filter(ally => (ally.hasAbility(['plus', 'minus']) &&
				(!ally.volatiles['maxguard'] || this.runEvent('TryHit', ally, source, move))));
			if (!targets.length) return false;

			let didSomething = false;
			for (const target of targets) {
				const boostValue = 1
				didSomething = this.boost({def: boostValue, spd: boostValue}, target, source, move, false, true) || didSomething;
			}
			return didSomething;
		},
	},
	mudsport: {
		inherit: true,
		isNonstandard: null,
		condition: {
			duration: 5,
			onFieldStart(field, source) {
				this.add('-fieldstart', 'move: Mud Sport', '[of] ' + source);
			},
			onBasePowerPriority: 1,
			onBasePower(basePower, attacker, defender, move) {
				if (move.type === 'Electric') {
					this.debug('mud sport weaken');
					return this.chainModify([1352, 4096]);
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 4,
			onFieldEnd() {
				this.add('-fieldend', 'move: Mud Sport');
			},
		},
	},
	charge: {
		inherit: true,
		condition: {
			onStart(pokemon, source, effect) {
				if (effect && ['Electromorphosis', 'Wind Power'].includes(effect.name)) {
					this.add('-start', pokemon, 'Charge', this.activeMove?.name || '', '[from] ability: ' + effect.name);
				} else if (effect?.id === 'elementalseed') {
					this.add('-start', pokemon, 'Charge', this.activeMove?.name || '', '[from] item: ' + effect.name);
				} else {
					this.add('-start', pokemon, 'Charge');
				}
			},
			onRestart(pokemon, source, effect) {
				if (effect && ['Electromorphosis', 'Wind Power'].includes(effect.name)) {
					this.add('-start', pokemon, 'Charge', this.activeMove?.name || '', '[from] ability: ' + effect.name);
				} else {
					this.add('-start', pokemon, 'Charge');
				}
			},
			onBasePowerPriority: 9,
			onBasePower(basePower, attacker, defender, move) {
				if (move.type === 'Electric') {
					this.debug('charge boost');
					return this.chainModify(2);
				}
			},
			onMoveAborted(pokemon, target, move) {
				if (move.type === 'Electric' && move.id !== 'charge') {
					pokemon.removeVolatile('charge');
				}
			},
			onAfterMove(pokemon, target, move) {
				if (move.type === 'Electric' && move.id !== 'charge') {
					pokemon.removeVolatile('charge');
				}
			},
			onEnd(pokemon) {
				this.add('-end', pokemon, 'Charge', '[silent]');
			},
		},
	},
	ingrain: {
		inherit: true,
		condition: {
			onStart(pokemon) {
				this.add('-start', pokemon, 'move: Ingrain');
			},
			onResidualOrder: 7,
			onResidual(pokemon) {
				const denominator = 16
				this.heal(pokemon.baseMaxhp / denominator);
			},
			onTrapPokemon(pokemon) {
				pokemon.tryTrap();
			},
			// groundedness implemented in battle.engine.js:BattlePokemon#isGrounded
			onDragOut(pokemon) {
				this.add('-activate', pokemon, 'move: Ingrain');
				return null;
			},
		},
	},
	razorwind: {
		inherit: true,
		isNonstandard: null,
		flags: {charge: 1, protect: 1, mirror: 1, metronome: 1, nosleeptalk: 1, failinstruct: 1, wind: 1},
	},
	floralhealing: {
		inherit: true,
		flags: {protect: 1, reflectable: 1, heal: 1, allyanim: 1, metronome: 1, snatch: 1},
		onHit(target, source) {
			let success = false;
			success = !!this.heal(Math.ceil(target.baseMaxhp * 0.5));
			if (success && !target.isAlly(source)) {
				target.staleness = 'external';
			}
			if (!success) {
				this.add('-fail', target, 'heal');
				return this.NOT_FAIL;
			}
			return success;
		},
	},
	synthesis: {
		inherit: true,
		onHit(pokemon) {
			let factor = 0.5;
			switch (pokemon.effectiveWeather()) {
			case 'sunnyday':
			case 'desolateland':
				factor = 0.667;
				break;
			case 'raindance':
			case 'primordialsea':
			case 'sandstorm':
			case 'hail':
			case 'snowscape':
				factor = 0.25;
				break;
			}
			const success = !!this.heal(this.modify(pokemon.maxhp, factor));
			if (!success) {
				this.add('-fail', pokemon, 'heal');
				return this.NOT_FAIL;
			}
			return success;
		},
	},
	leechseed: {
		inherit: true,
		condition: {
			onStart(target) {
				this.add('-start', target, 'move: Leech Seed');
			},
			onResidualOrder: 8,
			onResidual(pokemon) {
				const target = this.getAtSlot(pokemon.volatiles['leechseed'].sourceSlot);
				if (!target || target.fainted || target.hp <= 0) {
					this.debug('Nothing to leech into');
					return;
				}
				let modifier = 1;
				var damage = this.damage(pokemon.baseMaxhp * modifier / 8, pokemon, target);
				if (damage) {
					this.heal(damage, target, pokemon);
				}
			},
		},
		onTryImmunity(target) {
			return !target.hasType('Grass');
		},
	},
	growth: {
		inherit: true,
		type: "Grass",
	},
	naturesmadness: {
		inherit: true,
		isNonstandard: null,
	},
	aquaring: {
		inherit: true,
		condition: {
			onStart(pokemon) {
				this.add('-start', pokemon, 'Aqua Ring');
			},
			onResidualOrder: 6,
			onResidual(pokemon) {
				this.heal(pokemon.baseMaxhp / 16);
			},
		},
	},
	barbbarrage: {
		inherit: true,
		secondary: {...BaseMoves.barbbarrage.secondary, chance: 30},
		zMove: {basePower: 160},
	},
	venomdrench: {
		inherit: true,
		isNonstandard: null,
	},
	wish: {
		inherit: true,
		pp: 5,
	},
	auroraveil: {
		inherit: true,
		condition: {
			duration: 5,
			durationCallback(target, source, effect) {
				let modifiedDuration = 5;
				if (source?.hasItem('lightclay')) {
					modifiedDuration += 3;
				}
				return modifiedDuration;
			},
			onAnyModifyDamage(damage, source, target, move) {
				if (target !== source && this.effectState.target.hasAlly(target)) {
					if ((target.side.getSideCondition('reflect') && this.getCategory(move) === 'Physical') ||
						(target.side.getSideCondition('lightscreen') && this.getCategory(move) === 'Special')) {
						return;
					}
					if (!target.getMoveHitData(move).crit && !move.infiltrates) {
						this.debug('Aurora Veil weaken');
						if (this.activePerHalf > 1) return this.chainModify([2732, 4096]);
						return this.chainModify(0.5);
					}
				}
			},
			onSideStart(side) {
				this.add('-sidestart', side, 'move: Aurora Veil');
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 10,
			onSideEnd(side) {
				this.add('-sideend', side, 'move: Aurora Veil');
			},
		},
	},
	takeheart: {
		inherit: true,
		pp: 20,
	},
	partingshot: {
		inherit: true,
		onHit(target, source, move) {
			const boostTable = {atk: -1, spa: -1};
			const success = this.boost(boostTable, target, source);
			if (!success && !target.hasAbility('mirrorarmor')) {
				delete move.selfSwitch;
			}
		},
	},
	tailwind: {
		inherit: true,
		condition: {
			duration: 4,
			durationCallback(target, source, effect) {
				if (source?.hasAbility('persistent')) {
					this.add('-activate', source, 'ability: Persistent', '[move] Tailwind');
					return 6;
				}
				return 4;
			},
			onSideStart(side, source) {
				if (source?.hasAbility('persistent')) {
					this.add('-sidestart', side, 'move: Tailwind', '[persistent]');
				} else {
					this.add('-sidestart', side, 'move: Tailwind');
				}
			},
			onModifySpe(spe, pokemon) {
				return this.chainModify(2);
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 5,
			onSideEnd(side) {
				this.add('-sideend', side, 'move: Tailwind');
			},
		},
	},
	weatherball: {
		inherit: true,
		onModifyType(move, pokemon) {
			switch (pokemon.effectiveWeather()) {
			case 'sunnyday':
			case 'desolateland':
				move.type = 'Fire';
				break;
			case 'raindance':
			case 'primordialsea':
				move.type = 'Water';
				break;
			case 'sandstorm':
				move.type = 'Rock';
				break;
			case 'hail':
			case 'snowscape':
				move.type = 'Ice';
				break;
			case 'deltastream':
				if (this.field.isBattlefield('skyfield')) move.type = 'Flying';
				break;
			case 'shadowsky':
				move.type = '???';
				break;
			}
		},
		onModifyMove(move, pokemon) {
			switch (pokemon.effectiveWeather()) {
			case 'sunnyday':
			case 'desolateland':
				move.basePower *= 2;
				break;
			case 'raindance':
			case 'primordialsea':
				move.basePower *= 2;
				break;
			case 'sandstorm':
				move.basePower *= 2;
				break;
			case 'hail':
			case 'snowscape':
				move.basePower *= 2;
				break;
			case 'deltastream':
				if (this.field.isBattlefield(['skyfield', 'rainbowfield'])) move.basePower *= 2;
				break;
			case 'shadowsky':
				move.basePower *= 2;
				break;
			}
			this.debug('BP: ' + move.basePower);
		},
	},
	perishsong: {
		inherit: true,
		condition: {
			duration: 4,
			durationCallback(source, effect) {
				if (source.volatiles['infernalperish']) {
					return 1;
				}
				return 4;
			},
			onEnd(target) {
				this.add('-start', target, 'perish0');
				target.faint();
			},
			onResidualOrder: 24,
			onResidual(pokemon) {
				const duration = pokemon.volatiles['perishsong'].duration;
				this.add('-start', pokemon, 'perish' + duration);
			},
		},
	},
	nightmare: {
		inherit: true,
		isNonstandard: null,
		condition: {
			noCopy: true,
			onStart(pokemon) {
				if (pokemon.status !== 'slp' && !pokemon.hasAbility('comatose') && !pokemon.foes().some(foe => foe.hasAbility('worldofnightmares'))) {
					return false;
				}
				this.add('-start', pokemon, 'Nightmare');
			},
			onResidualOrder: 11,
			onResidual(pokemon) {
				this.damage(pokemon.baseMaxhp / 4);
			},
		},
	},
	moonlight: {
		inherit: true,
		onHit(pokemon) {
			let factor = 0.5;
			switch (pokemon.effectiveWeather()) {
			case 'sunnyday':
			case 'desolateland':
				factor = 0.667;
				break;
			case 'raindance':
			case 'primordialsea':
			case 'sandstorm':
			case 'hail':
			case 'snowscape':
				factor = 0.25;
				break;
			}
			const success = !!this.heal(this.modify(pokemon.maxhp, factor));
			if (!success) {
				this.add('-fail', pokemon, 'heal');
				return this.NOT_FAIL;
			}
			return success;
		},
	},
	morningsun: {
		num: 234,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Morning Sun",
		pp: 5,
		priority: 0,
		flags: { snatch: 1, heal: 1, metronome: 1 },
		onHit(pokemon) {
			let factor = 0.5;
			switch (pokemon.effectiveWeather()) {
			case 'sunnyday':
			case 'desolateland':
				factor = 0.667;
				break;
			case 'raindance':
			case 'primordialsea':
			case 'sandstorm':
			case 'hail':
			case 'snowscape':
				factor = 0.25;
				break;
			}
			const success = !!this.heal(this.modify(pokemon.maxhp, factor));
			if (!success) {
				this.add('-fail', pokemon, 'heal');
				return this.NOT_FAIL;
			}
			return success;
		},
		target: "self",
		type: "Normal",
		zMove: { effect: 'clearnegativeboost' },
		contestType: "Beautiful",
	},
	solarbeam: {
		inherit: true,
		onTryMove(attacker, defender, move) {
			if (attacker.removeVolatile(move.id)) {
				return;
			}
			this.add('-prepare', attacker, move.name);
			if (['sunnyday', 'desolateland'].includes(attacker.effectiveWeather())) {
				this.attrLastMove('[still]');
				this.addMove('-anim', attacker, move.name, defender);
				return;
			}
			if (!this.runEvent('ChargeMove', attacker, defender, move)) {
				return;
			}
			attacker.addVolatile('twoturnmove', defender);
			return null;
		},
	},
	solarblade: {
		inherit: true,
		onTryMove(attacker, defender, move) {
			if (attacker.removeVolatile(move.id)) {
				return;
			}
			this.add('-prepare', attacker, move.name);
			if (['sunnyday', 'desolateland'].includes(attacker.effectiveWeather())) {
				this.attrLastMove('[still]');
				this.addMove('-anim', attacker, move.name, defender);
				return;
			}
			if (!this.runEvent('ChargeMove', attacker, defender, move)) {
				return;
			}
			attacker.addVolatile('twoturnmove', defender);
			return null;
		},
	},
	magicroom: {
		inherit: true,
		condition: {
			duration: 5,
			durationCallback(source, effect) {
				let modifiedDuration = 5;
				if (source?.hasAbility('persistent')) {
					this.add('-activate', source, 'ability: Persistent', '[move] Magic Room');
					modifiedDuration += 2;
				}
				if ((source?.item === 'amplifieldrock' && !source.hasAbility('klutz') && !source.volatiles['embargo'])) {
					modifiedDuration += 3;
				}
				return modifiedDuration;
			},
			onFieldStart(target, source) {
				if (source?.hasAbility('persistent')) {
					this.add('-fieldstart', 'move: Magic Room', `[of] ${source}`, '[persistent]');
				} else {
					this.add('-fieldstart', 'move: Magic Room', `[of] ${source}`);
				}
				for (const mon of this.getAllActive()) {
					this.singleEvent('End', mon.getItem(), mon.itemState, mon);
				}
			},
			onFieldRestart(target, source) {
				this.field.removePseudoWeather('magicroom');
			},
			// Item suppression implemented in Pokemon.ignoringItem() within sim/pokemon.js
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 6,
			onFieldEnd() {
				this.add('-fieldend', 'move: Magic Room', '[of] ' + this.effectState.source);
			},
		},
		target: "all",
		type: "Psychic",
		zMove: { boost: { spd: 1 } },
		contestType: "Clever",
	},
	trickroom: {
		inherit: true,
		condition: {
			duration: 5,
			durationCallback(source, effect) {
				let modifiedDuration = 5;
				if (source?.hasAbility('persistent')) {
					this.add('-activate', source, 'ability: Persistent', '[move] Trick Room');
					modifiedDuration += 2;
				}
				if (source?.hasItem('amplifieldrock')) {
					modifiedDuration += 3;
				}
				return modifiedDuration;
			},
			onFieldStart(target, source) {
				if (source?.hasAbility('persistent')) {
					this.add('-fieldstart', 'move: Trick Room', '[of] ' + source, '[persistent]');
				} else {
					this.add('-fieldstart', 'move: Trick Room', '[of] ' + source);
				}
			},
			onFieldRestart(target, source) {
				this.field.removePseudoWeather('trickroom');
			},
			// Speed modification is changed in Pokemon.getActionSpeed() in sim/pokemon.js
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 1,
			onFieldEnd() {
				this.add('-fieldend', 'move: Trick Room');
			},
		},
	},
	wonderroom: {
		inherit: true,
		condition: {
			duration: 5,
			durationCallback(source, effect) {
				let modifiedDuration = 5;
				if (source?.hasAbility('persistent')) {
					this.add('-activate', source, 'ability: Persistent', '[move] Wonder Room');
					modifiedDuration += 2;
				}
				if (source?.hasItem('amplifieldrock')) {
					modifiedDuration += 3;
				}
				return modifiedDuration;
			},
			onModifyMove(move, source, target) {
				// This code is for moves that use defensive stats as the attacking stat; see below for most of the implementation
				if (!move.overrideOffensiveStat) return;
				const statAndBoosts = move.overrideOffensiveStat;
				if (!['def', 'spd'].includes(statAndBoosts)) return;
				move.overrideOffensiveStat = statAndBoosts === 'def' ? 'spd' : 'def';
				this.hint(`${move.name} uses ${statAndBoosts === 'def' ? '' : 'Sp. '}Def boosts when Wonder Room is active.`);
			},
			onFieldStart(field, source) {
				if (source?.hasAbility('persistent')) {
					this.add('-fieldstart', 'move: Wonder Room', `[of] ${source}`, '[persistent]');
				} else {
					this.add('-fieldstart', 'move: Wonder Room', `[of] ${source}`);
				}
			},
			onFieldRestart(target, source) {
				this.field.removePseudoWeather('wonderroom');
			},
			// Swapping defenses partially implemented in sim/pokemon.js:Pokemon#calculateStat and Pokemon#getStat
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 5,
			onFieldEnd() {
				this.add('-fieldend', 'move: Wonder Room');
			},
		},
	},
	gravity: {
		inherit: true,
		condition: {
			duration: 5,
			durationCallback(source, effect) {
				let modifiedDuration = 5;
				if (source?.hasAbility('persistent')) {
					this.add('-activate', source, 'ability: Persistent', '[move] Gravity');
					modifiedDuration += 2;
				}
				if (source?.hasItem('amplifieldrock')) {
					modifiedDuration += 3;
				}
				return modifiedDuration;
			},
			onFieldStart(target, source) {
				if (source?.hasAbility('persistent')) {
					this.add('-fieldstart', 'move: Gravity', '[persistent]');
				} else {
					this.add('-fieldstart', 'move: Gravity');
				}
				for (const pokemon of this.getAllActive()) {
					let applies = false;
					if (pokemon.removeVolatile('bounce') || pokemon.removeVolatile('fly')) {
						applies = true;
						this.queue.cancelMove(pokemon);
						pokemon.removeVolatile('twoturnmove');
					}
					if (pokemon.volatiles['skydrop']) {
						applies = true;
						this.queue.cancelMove(pokemon);

						if (pokemon.volatiles['skydrop'].source) {
							this.add('-end', pokemon.volatiles['twoturnmove'].source, 'Sky Drop', '[interrupt]');
						}
						pokemon.removeVolatile('skydrop');
						pokemon.removeVolatile('twoturnmove');
					}
					if (pokemon.volatiles['magnetrise']) {
						applies = true;
						delete pokemon.volatiles['magnetrise'];
					}
					if (pokemon.volatiles['telekinesis']) {
						applies = true;
						delete pokemon.volatiles['telekinesis'];
					}
					if (applies) this.add('-activate', pokemon, 'move: Gravity');
				}
			},
			onModifyAccuracy(accuracy) {
				if (typeof accuracy !== 'number') return;
				return this.chainModify([6840, 4096]);
			},
			onDisableMove(pokemon) {
				for (const moveSlot of pokemon.moveSlots) {
					if (this.dex.moves.get(moveSlot.id).flags['gravity']) {
						pokemon.disableMove(moveSlot.id);
					}
				}
			},
			// groundedness implemented in battle.engine.js:BattlePokemon#isGrounded
			onBeforeMovePriority: 6,
			onBeforeMove(pokemon, target, move) {
				if (move.flags['gravity'] && !move.isZ) {
					this.add('cant', pokemon, 'move: Gravity', move);
					return false;
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.flags['gravity'] && !move.isZ) {
					this.add('cant', pokemon, 'move: Gravity', move);
					return false;
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 2,
			onFieldEnd() {
				this.add('-fieldend', 'move: Gravity');
			},
		},
	},
	heartswap: {
		inherit: true,
		onHit(target, source) {
			const targetBoosts: SparseBoostsTable = {};
			const sourceBoosts: SparseBoostsTable = {};

			let i: BoostID;
			for (i in target.boosts) {
				targetBoosts[i] = target.boosts[i];
				sourceBoosts[i] = source.boosts[i];
			}

			target.setBoost(sourceBoosts);
			source.setBoost(targetBoosts);

			this.add('-swapboost', source, target, '[from] move: Heart Swap');

			const targetHP = target.getUndynamaxedHP();
			const averagehp = Math.floor((targetHP + source.hp) / 2) || 1;
			const targetChange = targetHP - averagehp;
			target.sethp(target.hp - targetChange);
			this.add('-sethp', target, target.getHealth, '[from] move: Pain Split', '[silent]');
			source.sethp(averagehp);
			this.add('-sethp', source, source.getHealth, '[from] move: Pain Split');
		},
	},
	lunarblessing: {
		inherit: true,
		zMove: {effect: 'heal'},
		onHit(pokemon) {
			const healMod = 0.25;
			const success = !!this.heal(this.modify(pokemon.maxhp, healMod));
			return pokemon.cureStatus() || success;
		},
	},
	curse: {
		inherit: true,
		onModifyMove(move, source) {
			if (!source.hasType('Ghost')) move.target = 'self';
		},
	},
	infernalparade: {
		inherit: true,
		basePower: 65,
		zMove: {basePower: 160},
	},
	clangoroussoul: {
		inherit: true,
		accuracy: true,
		zMove: {effect: 'clearnegativeboost'},
		onTryHit(pokemon, target, move) {
			if (!this.boost(move.boosts!)) return null;
			delete move.boosts;
		},
	},
	encore: {
		inherit: true,
		flags: {protect: 1, reflectable: 1, mirror: 1, bypasssub: 1, metronome: 1},
		condition: {
			duration: 3,
			noCopy: true, // doesn't get copied by Z-Baton Pass
			durationCallback(source, effect) {
				return 3;
			},
			onStart(target) {
				let move: Move | ActiveMove | null = target.lastMove;
				if (!move || target.volatiles['dynamax']) return false;

				if (move.isMax && move.baseMove) move = this.dex.moves.get(move.baseMove);
				const moveSlot = target.getMoveData(move.id);
				if (move.isZ || move.flags['failencore'] || !moveSlot || moveSlot.pp <= 0) {
					// it failed
					return false;
				}
				this.effectState.move = move.id;
				this.add('-start', target, 'Encore');
				if (!this.queue.willMove(target)) {
					this.effectState.duration!++;
				}
			},
			onOverrideAction(pokemon, target, move) {
				if (move.id !== this.effectState.move) return this.effectState.move;
			},
			onResidualOrder: 16,
			onResidual(target) {
				const moveSlot = target.getMoveData(this.effectState.move);
				if (!moveSlot || moveSlot.pp <= 0) {
					// early termination if you run out of PP
					target.removeVolatile('encore');
				}
			},
			onEnd(target) {
				this.add('-end', target, 'Encore');
			},
			onDisableMove(pokemon) {
				if (!this.effectState.move || !pokemon.hasMove(this.effectState.move)) {
					return;
				}
				for (const moveSlot of pokemon.moveSlots) {
					if (moveSlot.id !== this.effectState.move) {
						pokemon.disableMove(moveSlot.id);
					}
				}
			},
		},
	},
	reflect: {
		inherit: true,
		condition: {
			duration: 5,
			durationCallback(target, source, effect) {
				let modifiedDuration = 5;
				if (source?.hasItem('lightclay')) {
					modifiedDuration += 3;
				}
				return modifiedDuration;
			},
			onAnyModifyDamage(damage, source, target, move) {
				if (target !== source && this.effectState.target.hasAlly(target) && this.getCategory(move) === 'Physical') {
					if (!target.getMoveHitData(move).crit && !move.infiltrates) {
						this.debug('Reflect weaken');
						if (this.activePerHalf > 1) return this.chainModify([2732, 4096]);
						return this.chainModify(0.5);
					}
				}
			},
			onSideStart(side) {
				this.add('-sidestart', side, 'Reflect');
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 1,
			onSideEnd(side) {
				this.add('-sideend', side, 'Reflect');
			},
		},
	},
	lightscreen: {
		inherit: true,
		condition: {
			duration: 5,
			durationCallback(target, source, effect) {
				let modifiedDuration = 5;
				if (source?.hasItem('lightclay')) {
					modifiedDuration += 3;
				}
				return modifiedDuration;
			},
			onAnyModifyDamage(damage, source, target, move) {
				if (target !== source && this.effectState.target.hasAlly(target) && this.getCategory(move) === 'Special') {
					if (!target.getMoveHitData(move).crit && !move.infiltrates) {
						this.debug('Light Screen weaken');
						if (this.activePerHalf > 1) return this.chainModify([2732, 4096]);
						return this.chainModify(0.5);
					}
				}
			},
			onSideStart(side) {
				this.add('-sidestart', side, 'move: Light Screen');
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 2,
			onSideEnd(side) {
				this.add('-sideend', side, 'move: Light Screen');
			},
		},
	},

	anchorshot: {
		inherit: true,
		isNonstandard: null,
		basePower: 90,
	},
	aromatherapy: {
		inherit: true,
		isNonstandard: null,
	},
	assist: {
		inherit: true,
		isNonstandard: null,
		flags: {failencore: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
	},
	autotomize: {
		inherit: true,
		isNonstandard: null,
	},
	barrier: {
		inherit: true,
		isNonstandard: null,
	},
	bestow: {
		inherit: true,
		isNonstandard: null,
	},
	bide: {
		inherit: true,
		isNonstandard: null,
	},
	boltbeak: {
		inherit: true,
		isNonstandard: null,
		basePower: 80,
	},
	bubble: {
		inherit: true,
		isNonstandard: null,
	},
	burnup: {
		inherit: true,
		isNonstandard: null,
	},
	captivate: {
		inherit: true,
		isNonstandard: null,
	},
	chatter: {
		inherit: true,
		isNonstandard: null,
		flags: {protect: 1, mirror: 1, sound: 1, distance: 1, bypasssub: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failmimic: 1, failmefirst: 1, nosketch: 1},
	},
	chipaway: {
		inherit: true,
		isNonstandard: null,
	},
	clamp: {
		inherit: true,
		isNonstandard: null,
		pp: 10,
	},
	constrict: {
		inherit: true,
		isNonstandard: null,
	},
	coreenforcer: {
		inherit: true,
		isNonstandard: null,
	},
	craftyshield: {
		inherit: true,
		isNonstandard: null,
		flags: {failcopycat: 1},
	},
	cut: {
		inherit: true,
		isNonstandard: null,
	},
	dizzypunch: {
		inherit: true,
		isNonstandard: null,
	},
	doubleironbash: {
		inherit: true,
		isNonstandard: null,
		zMove: {basePower: 190},
	},
	doubleslap: {
		inherit: true,
		isNonstandard: null,
	},
	dragonrage: {
		inherit: true,
		isNonstandard: null,
	},
	dualchop: {
		inherit: true,
		isNonstandard: null,
	},
	embargo: {
		inherit: true,
		isNonstandard: null,
	},
	eternabeam: {
		inherit: true,
		isNonstandard: null,
	},
	feintattack: {
		inherit: true,
		isNonstandard: null,
	},
	fishiousrend: {
		inherit: true,
		isNonstandard: null,
		basePower: 80,
	},
	flameburst: {
		inherit: true,
		isNonstandard: null,
	},
	flash: {
		inherit: true,
		isNonstandard: null,
	},
	flowershield: {
		inherit: true,
		isNonstandard: null,
	},
	foresight: {
		inherit: true,
		isNonstandard: null,
	},
	frustration: {
		inherit: true,
		isNonstandard: null,
	},
	gearup: {
		inherit: true,
		isNonstandard: null,
	},
	grasswhistle: {
		inherit: true,
		isNonstandard: null,
	},
	hail: {
		inherit: true,
		isNonstandard: null,
		pp: 5,
	},
	healblock: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpower: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerbug: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerdark: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerdragon: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerelectric: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerfighting: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerfire: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerflying: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerghost: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowergrass: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerground: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerice: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerpoison: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerpsychic: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerrock: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowersteel: {
		inherit: true,
		isNonstandard: null,
	},
	hiddenpowerwater: {
		inherit: true,
		isNonstandard: null,
	},
	hyperfang: {
		inherit: true,
		isNonstandard: null,
	},
	karatechop: {
		inherit: true,
		isNonstandard: null,
	},
	kingsshield: {
		inherit: true,
		isNonstandard: null,
		pp: 5,
	},
	landswrath: {
		inherit: true,
		isNonstandard: null,
	},
	laserfocus: {
		inherit: true,
		isNonstandard: null,
	},
	leaftornado: {
		inherit: true,
		isNonstandard: null,
		secondary: {...BaseMoves.leaftornado.secondary, chance: 30},
	},
	lightofruin: {
		inherit: true,
		isNonstandard: null,
	},
	luckychant: {
		inherit: true,
		isNonstandard: null,
	},
	magiccoat: {
		inherit: true,
		isNonstandard: null,
	},
	magnetbomb: {
		inherit: true,
		isNonstandard: null,
	},
	magnitude: {
		inherit: true,
		isNonstandard: null,
	},
	matblock: {
		inherit: true,
		isNonstandard: null,
	},
	meditate: {
		inherit: true,
		isNonstandard: null,
	},
	mefirst: {
		inherit: true,
		isNonstandard: null,
		flags: {protect: 1, bypasssub: 1, failencore: 1, failmefirst: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1},
	},
	mindreader: {
		inherit: true,
		isNonstandard: null,
	},
	miracleeye: {
		inherit: true,
		isNonstandard: null,
	},
	mirrormove: {
		inherit: true,
		isNonstandard: null,
		flags: {failencore: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1, protect: 1, nosketch: 1},
	},
	mirrorshot: {
		inherit: true,
		isNonstandard: null,
	},
	naturalgift: {
		inherit: true,
		isNonstandard: null,
	},
	needlearm: {
		inherit: true,
		isNonstandard: null,
	},
	oblivionwing: {
		inherit: true,
		isNonstandard: null,
	},
	octolock: {
		inherit: true,
		isNonstandard: null,
		accuracy: true,
		flags: {protect: 1, metronome: 1},
		zMove: {boost: {atk: 2}},
	},
	odorsleuth: {
		inherit: true,
		isNonstandard: null,
	},
	ominouswind: {
		inherit: true,
		isNonstandard: null,
		flags: {protect: 1, mirror: 1, metronome: 1, wind: 1},
	},
	poweruppunch: {
		inherit: true,
		isNonstandard: null,
		pp: 30,
	},
	psywave: {
		inherit: true,
		isNonstandard: null,
	},
	punishment: {
		inherit: true,
		isNonstandard: null,
	},
	pursuit: {
		inherit: true,
		isNonstandard: null,
	},
	rage: {
		inherit: true,
		isNonstandard: null,
	},
	refresh: {
		inherit: true,
		isNonstandard: null,
	},
	return: {
		inherit: true,
		isNonstandard: null,
	},
	revenge: {
		inherit: true,
		isNonstandard: null,
	},
	rockclimb: {
		inherit: true,
		isNonstandard: null,
	},
	rollingkick: {
		inherit: true,
		isNonstandard: null,
	},
	rototiller: {
		inherit: true,
		isNonstandard: null,
	},
	searingshot: {
		inherit: true,
		isNonstandard: null,
	},
	signalbeam: {
		inherit: true,
		isNonstandard: null,
	},
	silverwind: {
		inherit: true,
		isNonstandard: null,
		flags: {protect: 1, mirror: 1, metronome: 1, wind: 1},
	},
	skullbash: {
		inherit: true,
		isNonstandard: null,
	},
	skydrop: {
		inherit: true,
		isNonstandard: null,
	},
	skyuppercut: {
		inherit: true,
		isNonstandard: null,
	},
	smellingsalts: {
		inherit: true,
		isNonstandard: null,
	},
	snatch: {
		inherit: true,
		isNonstandard: null,
	},
	sonicboom: {
		inherit: true,
		isNonstandard: null,
	},
	spotlight: {
		inherit: true,
		isNonstandard: null,
	},
	steamroller: {
		inherit: true,
		isNonstandard: null,
	},
	stormthrow: {
		inherit: true,
		isNonstandard: null,
	},
	submission: {
		inherit: true,
		isNonstandard: null,
	},
	synchronoise: {
		inherit: true,
		isNonstandard: null,
		pp: 15,
	},
	telekinesis: {
		inherit: true,
		isNonstandard: null,
	},
	thousandarrows: {
		inherit: true,
		isNonstandard: null,
	},
	thousandwaves: {
		inherit: true,
		isNonstandard: null,
	},
	trumpcard: {
		inherit: true,
		isNonstandard: null,
	},
	twineedle: {
		inherit: true,
		isNonstandard: null,
	},
	vcreate: {
		inherit: true,
		isNonstandard: null,
	},
	vitalthrow: {
		inherit: true,
		isNonstandard: null,
	},
	wakeupslap: {
		inherit: true,
		isNonstandard: null,
	},
	watersport: {
		inherit: true,
		isNonstandard: null,
	},
	wringout: {
		inherit: true,
		isNonstandard: null,
	},

	barrage: {
		inherit: true,
		isNonstandard: null,
	},
	boneclub: {
		inherit: true,
		isNonstandard: null,
	},
	bonemerang: {
		inherit: true,
		isNonstandard: null,
	},
	cometpunch: {
		inherit: true,
		isNonstandard: null,
	},
	eggbomb: {
		inherit: true,
		isNonstandard: null,
	},
	geargrind: {
		inherit: true,
		isNonstandard: null,
		accuracy: 90,
		basePower: 60,
	},
	geomancy: {
		inherit: true,
		isNonstandard: null,
	},
	grudge: {
		inherit: true,
		isNonstandard: null,
	},
	headcharge: {
		inherit: true,
		isNonstandard: null,
	},
	healorder: {
		inherit: true,
		isNonstandard: null,
	},
	heartstamp: {
		inherit: true,
		isNonstandard: null,
	},
	iceball: {
		inherit: true,
		isNonstandard: null,
	},
	jumpkick: {
		inherit: true,
		isNonstandard: null,
	},
	kinesis: {
		inherit: true,
		isNonstandard: null,
	},
	lovelykiss: {
		inherit: true,
		isNonstandard: null,
	},
	meteorassault: {
		inherit: true,
		isNonstandard: null,
		basePower: 170,
	},
	mindblown: {
		inherit: true,
		isNonstandard: null,
	},
	mudbomb: {
		inherit: true,
		isNonstandard: null,
	},
	obstruct: {
		inherit: true,
		isNonstandard: null,
		accuracy: true,
		pp: 5,
		flags: {failcopycat: 1, noassist: 1},
		zMove: {effect: 'clearnegativeboost'},
	},
	octazooka: {
		inherit: true,
		isNonstandard: null,
	},
	powder: {
		inherit: true,
		isNonstandard: null,
		accuracy: true,
	},
	psychoshift: {
		inherit: true,
		isNonstandard: null,
	},
	purify: {
		inherit: true,
		isNonstandard: null,
		pp: 5,
		flags: {protect: 1, reflectable: 1, heal: 1, metronome: 1, snatch: 1},
	},
	shadowbone: {
		inherit: true,
		isNonstandard: null,
	},
	sharpen: {
		inherit: true,
		isNonstandard: null,
	},
	shelltrap: {
		inherit: true,
		isNonstandard: null,
		pp: 10,
		flags: {protect: 1, failmefirst: 1, nosleeptalk: 1, noassist: 1, failcopycat: 1, failinstruct: 1, failencore: 1},
	},
	snaptrap: {
		inherit: true,
		isNonstandard: null,
		type: "Steel",
	},
	spectralthief: {
		inherit: true,
		isNonstandard: null,
	},
	spiderweb: {
		inherit: true,
		isNonstandard: null,
		flags: {reflectable: 1, mirror: 1, metronome: 1},
	},
	spikecannon: {
		inherit: true,
		isNonstandard: null,
		zMove: {basePower: 100},
	},
	technoblast: {
		inherit: true,
		isNonstandard: null,
	},
	trickortreat: {
		inherit: true,
		isNonstandard: null,
	},
	// custom move
	alphashot: {
		num: 1,
		accuracy: 100,
		basePower: 50,
		category: "Special",
		name: "Alpha Shot",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		shortDesc: "No additional effect.",
		target: "normal",
		type: "Normal",
		contestType: "Tough",
	},
	aquabatics: {
		num: 2,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Aquabatics",
		pp: 15,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		boosts: {
			spa: 1,
			spe: 1,
		},
		desc: "Raises the user's Special Attack and Speed by 1 stage.",
		shortDesc: "Raises the user's Sp. Attack and Speed by 1.",
		target: "self",
		type: "Water",
		zMove: {effect: 'clearnegativeboost'},
		contestType: "Tough",
	},
	arenitewall: {
		num: 3,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Arenite Wall",
		pp: 20,
		priority: 0,
		flags: {snatch: 1, metronome: 1},
		sideCondition: 'arenitewall',
		onTry() {
			return this.field.isWeather(['sandstorm']);
		},
		condition: {
			duration: 5,
			durationCallback(target, source, effect) {
				if (source?.hasItem('lightclay')) {
					return 8;
				}
				return 5;
			},
			onTryPrimaryHit(target, source, move) {
				if (['brickbreak', 'psychicfangs', 'ragingbull'].includes(move.id)) target.side.removeSideCondition('arenitewall');
			},
			onAnyModifyDamage(damage, source, target, move) {
				if (target !== source && this.effectState.target.hasAlly(target)) {
					const hitData = target.getMoveHitData(move);
					if (hitData.typeMod > 0 && !hitData.crit && !move.infiltrates) {
						this.debug('Arenite Wall weaken');
						return this.chainModify(0.5);
					}
				}
			},
			onSideStart(side) {
				this.add('-sidestart', side, 'move: Arenite Wall');
			},
			onSideResidualOrder: 26,
			onSideResidualSubOrder: 10,
			onSideEnd(side) {
				this.add('-sideend', side, 'move: Arenite Wall');
			},
		},
		desc: "Halves super effective damage to the user's side for 5 turns. Critical hits and Infiltrator bypass the wall. Brick Break, Psychic Fangs, Raging Bull, Unleashed Power, Defog, and Screen Cleaner remove it. Requires Sandstorm, Beach Field, Desert Field, Rocky Field, or Deux Finalis. Lasts 8 turns with Light Clay or on Beach Field, Desert Field, or Rocky Field.",
		shortDesc: "Halves super effective damage for 5 turns. Needs sand or certain fields.",
		target: "allySide",
		type: "Ground",
		zMove: {boost: {def: 1}},
		contestType: "Tough",
	},
	barbedweb: {
		num: 4,
		accuracy: 100,
		basePower: 70,
		category: "Physical",
		name: "Barbed Web",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		critRatio: 2,
		secondary: {
			chance: 30,
			status: 'psn',
		},
		desc: "Has a higher chance for a critical hit. Has a 30% chance to poison the target.",
		shortDesc: "High critical hit ratio. 30% chance to poison the target.",
		target: "allAdjacentFoes",
		type: "Bug",
		contestType: "Tough",
	},
	bunrakubeatdown: {
		num: 5,
		accuracy: 100,
		basePower: 50,
		category: "Special",
		name: "Bunraku Beatdown",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		basePowerCallback(attacker, defender, move) {
			if (attacker.hasAbility('worldofnightmares')) return move.basePower + 15 * defender.side.pokemon.filter(p => p.fainted).length;
			return move.basePower + 10 * Math.min(6, attacker.side.pokemon.filter(p => p.fainted).length);
		},
		shortDesc: "Gains 10 power per fainted ally, up to 60. World of Nightmares counts fainted foes at 15 power each.",
		target: "normal",
		type: "Psychic",
		contestType: "Tough",
	},
	coldtruth: {
		num: 6,
		accuracy: 100,
		basePower: 95,
		category: "Special",
		name: "Cold Truth",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onHit(target, source) {
			target.addVolatile('torment')
		},
		desc: "Torments foe on hit.",
		shortDesc: "Torments foe on hit.",
		target: "allAdjacentFoes",
		type: "Ice",
		contestType: "Tough",
	},
	decimation: {
		num: 7,
		accuracy: 100,
		basePower: 100,
		category: "Special",
		name: "Decimation",
		pp: 20,
		priority: 1,
		flags: {protect: 1, mirror: 1, metronome: 1, cantusetwice: 1, failcopycat: 1, noassist: 1, nosketch: 1},
		secondary: {
			chance: 100,
			status: 'ptr',
		},
		ignoreAbility: true,
		desc: "Petrifies the target. Cannot be used twice in a row. This move and its effects ignore the Abilities of other Pokemon.",
		shortDesc: "Petrifies. Ignores abilities. Cannot be used twice in a row.",
		target: "normal",
		type: "Dark",
		contestType: "Tough",
	},
	deluge: {
		num: 8,
		accuracy: 100,
		basePower: 60,
		category: "Physical",
		name: "Deluge",
		pp: 10,
		priority: -4,
		flags: {protect: 1, mirror: 1, metronome: 1, contact: 1},
		basePowerCallback(pokemon, target, move) {
			const damagedByTarget = pokemon.attackedBy.some(
				p => p.source === target && p.damage > 0 && p.thisTurn
			);
			if (damagedByTarget) {
				this.debug('BP doubled for getting hit by ' + target);
				return move.basePower * 2;
			}
			return move.basePower;
		},
		desc: "Power doubles if the user was hit by the target this turn.",
		shortDesc: "Power doubles if user is damaged by the target.",
		target: "normal",
		type: "Water",
		contestType: "Tough",
	},
	desertsmark: {
		num: 9,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Desert's Mark",
		pp: 20,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onHit(target, source, move) {
			if ((target.types.join() !== 'Ground' || target.addedType) && target.setType('Ground')) {
				this.add('-start', target, 'typechange', target.getTypes().join('/'));
			} else if (target.volatiles['desertsmark'] && target.volatiles['partiallytrapped']) {
				return false;
			}
			target.addVolatile('desertsmark', source, move);
			if (target.addVolatile('partiallytrapped', source, move)) delete target.volatiles['partiallytrapped'].duration;
		},
		condition: {
			noCopy: true,
		},
		desc: "Marks the target and changes its type to Ground. Until it switches out, the target loses its Ground STAB and can take sandstorm damage. It becomes trapped and loses 1/8 of its maximum HP each turn (1/6 with Binding Band). The bind ends if the user leaves the field.",
		shortDesc: "Marks and binds the target. Changes its type to Ground.",
		target: "normal",
		type: "Ground",
		zMove: {boost: {atk: 1}},
		contestType: "Tough",
	},
	etherealtempest: {
		num: 10,
		accuracy: 100,
		basePower: 90,
		category: "Special",
		name: "Ethereal Tempest",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, wind: 1},
		secondary: {
			chance: 20,
			status: 'par',
		},
		target: "normal",
		desc: "Has a 20% chance to paralyze the target.",
		shortDesc: "20% chance to paralyze the target.",
		type: "Flying",
		contestType: "Cool",
	},
	feverpitch: {
		num: 11,
		accuracy: 100,
		basePower: 0,
		category: "Special",
		name: "Fever Pitch",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, sound: 1, bypasssub: 1},
		sleepUsable: true,
		onHit(target, source) {
			if (source.status === 'slp') source.cureStatus();
		},
		onModifyMove(move, pokemon) {
			move.magnitude = this.sample([5, 6, 6, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 10, 10, 11]);
			move.basePower = [40, 50, 65, 70, 85, 100, 130][move.magnitude - 5];
			if (pokemon.species.id === 'luvdisc' && pokemon.hasItem('luvdisccrest')) move.magnitude = 12;
		},
		onUseMoveMessage(pokemon, target, move) {
			this.add('-activate', pokemon, 'move: Fever Pitch', move.magnitude);
		},
		desc: "Power is 40, 50, 65, 70, 85, 100, or 130, with respective chances of 5%, 10%, 20%, 30%, 20%, 10%, and 5%. Wakes the user if it is asleep.",
		shortDesc: "Power varies from 40 to 130. Wakes the user.",
		target: "normal",
		type: "Fire",
		zMove: {basePower: 140},
		contestType: "Tough",
	},
	galestrike: {
		num: 12,
		accuracy: 100,
		basePower: 50,
		category: "Physical",
		name: "Gale Strike",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, contact: 1, metronome: 1},
		onModifyMove(move, source, target) {
			if (source.hp <= source.maxhp / 2) {
				move.willCrit = true;
			}
		},
		desc: "Move will land a critical hit if user is at or below 50% of its max HP.",
		shortDesc: "Move crits if user is at or below 50% of its max HP.",
		target: "normal",
		type: "Fighting",
		contestType: "Clever",
	},
	gildedarrow: {
		num: 13,
		accuracy: 100,
		basePower: 80,
		category: "Special",
		name: "Gilded Arrow",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		critRatio: 2,
		onModifyType(move, pokemon) {
			const types = pokemon.getTypes();
			move.type = types[1] && !['Dark', 'Fairy'].includes(types[1]) ? types[1] : types[0];
		},
		desc: "Has a higher chance for a critical hit. Type depends on user's last type, unless this is Dark or Fairy, in which case the first type is used instead.",
		shortDesc: "High crit ratio. Type depends on user's last type, unless Dark or Fairy.",
		target: "normal",
		type: "Normal",
		contestType: "Clever",
	},
	gildedhelix: {
		num: 14,
		accuracy: 100,
		basePower: 50,
		category: "Special",
		name: "Gilded Helix",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, failcopycat: 1, noassist: 1, nosketch: 1},
		onModifyType(move, pokemon) {
			const types = pokemon.getTypes();
			move.type = types[1] && !['Dark', 'Fairy'].includes(types[1]) ? types[1] : types[0];
		},
		multihit: 2,
		critRatio: 2,
		desc: "High crit ratio. Hits twice. If the first hit breaks the target's substitute, it will take damage for the second hit. Type depends on user's last type, unless this is Dark or Fairy, in which case the first type is used instead.",
		shortDesc: "High crit ratio. Hits 2 times in one turn. Type depends on user's last type, unless Dark or Fairy.",
		target: "normal",
		type: "Normal",
		contestType: "Clever",
	},
	heavenlywing: {
		num: 15,
		accuracy: true,
		basePower: 90,
		category: "Physical",
		name: "Heavenly Wing",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onHit(target) {
			target.clearBoosts();
			this.add('-clearboost', target);
		},
		shortDesc: "Resets all of the target's stat stages to 0.",
		target: "normal",
		type: "Flying",
		contestType: "Beautiful",
	},
	hexingslash: {
		num: 16,
		accuracy: 100,
		basePower: 90,
		category: "Physical",
		name: "Hexing Slash",
		pp: 15,
		priority: 0,
		flags: {protect: 1, contact: 1, mirror: 1, heal: 1, metronome: 1, slicing: 1},
		drain: [1, 2],
		secondary: {
			chance: 30,
			status: 'psn',
		},
		desc: "Restores half the damage dealt and has a 30% chance to poison the target.",
		shortDesc: "Drains 50% of damage dealt. 30% chance to poison.",
		target: "normal",
		type: "Ghost",
		contestType: "Clever",
	},
	hoarfrostmoon: {
		num: 17,
		accuracy: 90,
		basePower: 90,
		category: "Special",
		name: "Hoarfrost Moon",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: {
			chance: 50,
			self: {
				boosts: {
					spa: 1,
				},
			},
		},
		desc: "Has a 50% chance to raise the user's Special Attack by 1 stage.",
		shortDesc: "50% chance to raise the user's Sp. Atk by 1.",
		target: "allAdjacentFoes",
		type: "Ice",
		contestType: "Beautiful",
	},
	irritation: {
		num: 18,
		accuracy: 100,
		basePower: 60,
		basePowerCallback(pokemon, target, move) {
			if (target.status || target.hasAbility('comatose')) {
				this.debug('BP doubled from status condition');
				return move.basePower * 2;
			}
			return move.basePower;
		},
		category: "Special",
		name: "Irritation",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		desc: "Power doubles if the target has a non-volatile status condition.",
		shortDesc: "Power doubles if the target has a status ailment.",
		target: "normal",
		type: "Bug",
		zMove: {basePower: 160},
		contestType: "Clever",
	},
	magmadrift: {
		num: 19,
		accuracy: 100,
		basePower: 90,
		category: "Special",
		name: "Magma Drift",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, nonsky: 1, metronome: 1, defrost: 1},
		shortDesc: "Hits adjacent Pokemon.",
		target: "allAdjacent",
		type: "Fire",
		contestType: "Beautiful",
	},
	matrixshot: {
		num: 20,
		accuracy: 100,
		basePower: 90,
		category: "Physical",
		overrideDefensiveStat: 'spd',
		name: "Matrix Shot",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		desc: "Deals damage to the target based on its Special Defense instead of Defense.",
		shortDesc: "Damages target based on Sp. Def, not Defense.",
		target: "normal",
		type: "Rock",
		contestType: "Beautiful",
	},
	mirrorbeam: {
		num: 21,
		accuracy: 100,
		basePower: 90,
		category: "Special",
		name: "Mirror Beam",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		shortDesc: "With Reflector, uses the most effective of the user's original primary type and its copied types.",
		target: "normal",
		type: "Steel",
		contestType: "Beautiful",
	},
	mudbarrage: {
		num: 22,
		accuracy: 95,
		basePower: 25,
		category: "Special",
		name: "Mud Barrage",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		multihit: [2, 5],
		desc: "Hits two to five times. Has a 35% chance to hit two or three times and a 15% chance to hit four or five times. If one of the hits breaks the target's substitute, it will take damage for the remaining hits. If the user has the Skill Link Ability, this move will always hit five times. If the user is holding Loaded Dice, this move will hit 4-5 times.",
		shortDesc: "Hits 2-5 times in one turn.",
		target: "normal",
		type: "Ground",
		contestType: "Beautiful",
	},	
	multipulse: {
		num: 23,
		accuracy: 100,
		basePower: 65,
		category: "Special",
		name: "Multipulse",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onModifyType(move, pokemon) {
			if (pokemon.ignoringItem()) return;
			const item = pokemon.getItem();
			if (item.id && item.onPlate && !item.zMove) {
				move.type = item.onPlate;
			}
		},
		desc: "This move's type depends on the user's held Plate.",
		shortDesc: "Type varies based on the held Plate.",
		target: "normal",
		type: "Normal",
		contestType: "Beautiful",
	},
	poisonsweep: {
		num: 24,
		accuracy: 100,
		basePower: 50,
		category: "Physical",
		name: "Poison Sweep",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		secondary: {
			chance: 30,
			boosts: {
				spe: -1,
			},
		},
		desc: "Has a 30% chance to lower the target's Speed by 1 stage.",
		shortDesc: "30% chance to lower the foe's Speed by 1.",
		target: "normal",
		type: "Poison",
		contestType: "Cool",
	},
	pyrokinesis: {
		num: 25,
		accuracy: 100,
		basePower: 80,
		category: "Special",
		name: "Pyrokinesis",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, defrost: 1},
		thawsTarget: true,
		secondary: {
			chance: 30,
			status: 'brn',
		},
		desc: "Has a 30% chance to burn the target. Thaws the user and the target.",
		shortDesc: "30% chance to burn the target. Thaws user and target.",
		target: "normal",
		type: "Psychic",
		contestType: "Cool",
	},
	quicksilverspear: {
		num: 26,
		accuracy: 75,
		basePower: 80,
		category: "Physical",
		name: "Quicksilver Spear",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1},
		volatileStatus: 'quicksilverspear',
		condition: {
			noCopy: true,
			onStart(pokemon) {
				this.add('-start', pokemon, 'move: Quicksilver Spear');
			},
			onResidualOrder: 13,
			onResidual(pokemon) {
				this.damage(pokemon.baseMaxhp / 16);
			},
			onEnd(pokemon) {
				this.add('-end', pokemon, 'move: Quicksilver Spear');
			},
		},
		secondary: {
			boosts: {
				spe: -1,
			},
		},
		desc: "Lowers the target's Speed by 1 stage. The target loses 1/16 of its maximum HP at the end of each turn until it switches out.",
		shortDesc: "Lowers Speed by 1. Target loses 1/16 max HP each turn.",
		target: "normal",
		type: "Steel",
		contestType: "Cool",
	},
	riftsnare: {
		num: 27,
		accuracy: 95,
		basePower: 90,
		category: "Physical",
		name: "Rift Snare",
		pp: 5,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		shortDesc: "No additional effect.",
		target: "normal",
		type: "Grass",
		contestType: "Cool",
	},
	slashandburn: {
		num: 28,
		accuracy: 90,
		basePower: 90,
		category: "Physical",
		name: "Slash and Burn",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, contact: 1, slicing: 1},
		thawsTarget: true,
		secondary: {
			chance: 10,
			status: 'brn',
		},
		target: "normal",
		type: "Grass",
		contestType: "Cool",
		desc: "Has a 10% chance to burn the target.",
		shortDesc: "10% chance to burn the target.",
	},
	solarflare: {
		num: 29,
		accuracy: 95,
		basePower: 100,
		category: "Physical",
		name: "Solar Flare",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: {
			chance: 50,
			self: {
				boosts: {
					atk: 1,
				},
			},
		},
		desc: "Has a 50% chance to raise the user's Attack by 1 stage.",
		shortDesc: "50% chance to raise the user's Atk by 1.",
		target: "normal",
		type: "Fire",
		contestType: "Cool",
	},
	sparkleon: {
		num: 30,
		accuracy: 100,
		basePower: 120,
		category: "Physical",
		name: "Sparkle On",
		pp: 15,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		recoil: [1, 3],
		target: "normal",
		desc: "If the target lost HP, the user takes recoil damage equal to 33% the HP lost by the target, rounded half up, but not less than 1 HP.",
		shortDesc: "Has 33% recoil.",
		type: "Fairy",
		contestType: "Tough",
	},
	spectralscream: {
		num: 31,
		accuracy: 100,
		basePower: 65,
		category: "Special",
		name: "Spectral Scream",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, sound: 1, bypasssub: 1},
		secondary: {
			chance: 60,
			self: {
				onHit(pokemon) {
					this.boost(this.randomChance(1, 2) ? {def: 1} : {spd: 1}, pokemon);
				},
			},
		},
		desc: "Has a 60% chance to raise user's Defense or Special Defense by 1 stage.",
		shortDesc: "60% chance to raise the user's Def or Sp. Def by 1.",
		target: "normal",
		type: "Ghost",
	},
	stackingshot: {
		num: 32,
		accuracy: 100,
		basePower: 40,
		basePowerCallback(pokemon, target, move) {
			if (!pokemon.volatiles['furycutter'] || move.hit === 1 ||
				(move.hit > 1 && ((pokemon.species.id === 'ledian' && pokemon.hasItem('lediancrest')) ||
				(move.hit === 2 && pokemon.species.id === 'cinccino' && pokemon.hasItem('cinccinocrest'))))) {
				pokemon.addVolatile('furycutter');
			}
			const bp = this.clampIntRange(move.basePower * pokemon.volatiles['furycutter'].multiplier, 1, 160);
			this.debug('BP: ' + bp);
			return bp;
		},
		category: "Physical",
		name: "Stacking Shot",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, punch: 1},
		desc: "Consecutive successful uses of this move or Fury Cutter double the power, up to 160.",
		shortDesc: "Shares Fury Cutter's power increases, up to 160.",
		target: "normal",
		type: "Fighting",
		contestType: "Cool",
	},
	superumdmove: {
		num: 33,
		accuracy: 100,
		basePower: 90,
		category: "Physical",
		name: "Super U.M.D. Move",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onModifyType(move, pokemon) {
			if (pokemon.hasType('???')) move.type = '???';
		},
		onModifyMove(move, pokemon, target) {
			if (!target) return;
			ModMoves.photongeyser.onModifyMove!.call(this, move, pokemon, target);
			if (move.category === 'Physical') {
				move.flags.contact = 1;
				move.secondaries = [{chance: 20, boosts: {def: -1}}];
			} else {
				move.secondaries = [{chance: 20, boosts: {spd: -1}}];
			}
		},
		desc: "Uses Attack minus the target's Defense or Special Attack minus its Special Defense, whichever is greater. Ties use Special Attack. Has a 20% chance to lower the corresponding defense by 1 stage.",
		shortDesc: "20% chance to lower the defense it targets.",
		target: "normal",
		type: "Steel",
	},
	thunderraid: {
		num: 34,
		accuracy: 100,
		basePower: 20,
		basePowerCallback(pokemon, target, move) {
			return 20 * move.hit;
		},
		category: "Physical",
		name: "Thunder Raid",
		pp: 20,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		multihit: 3,
		multiaccuracy: true,
		desc: "Hits three times. Power increases to 40 for the second hit and 60 for the third. This move checks accuracy for each hit, and the attack ends if the target avoids a hit. If one of the hits breaks the target's substitute, it will take damage for the remaining hits. If the user has the Skill Link Ability, this move will always hit three times.",
		shortDesc: "Hits 3 times. Each hit can miss, but power rises.",
		target: "normal",
		type: "Electric",
		zMove: {basePower: 190},
		maxMove: {basePower: 140},
	},
	tidalwave: {
		num: 35,
		accuracy: 100,
		basePower: 75,
		category: "Special",
		name: "Tidal Wave",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		desc: "Hits adjacent Pokemon.",
		shortDesc: "Hits adjacent Pokemon.",
		target: "allAdjacent",
		type: "Water",
		contestType: "Beautiful",
	},
	uproot: {
		num: 36,
		accuracy: 100,
		basePower: 90,
		category: "Special",
		name: "Uproot",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		secondary: {
			chance: 100,
			boosts: {
				spd: -2,
			},
		},
		desc: "Has a 100% chance to lower the target's Special Defense by 2 stages.",
		shortDesc: "100% chance to lower the target's Sp. Def by 2.",
		target: "normal",
		type: "Grass",
	},
	venamskiss: {
		num: 37,
		accuracy: 100,
		basePower: 75,
		category: "Physical",
		name: "Venam's Kiss",
		desc: "This move's type effectiveness against Steel is changed to be super effective no matter what this move's type is.",
		shortDesc: "Super effective on Steel. 10% chance to poison foe.",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, contact: 1},
		ignoreImmunity: {'Poison': true},
		onEffectiveness(typeMod, target, type) {
			if (type === 'Steel') return 1;
		},
		secondary: {
			chance: 10,
			status: 'psn',
		},
		target: "normal",
		type: "Poison",
		contestType: "Beautiful",
	},
	vileassault: {
		num: 38,
		accuracy: 100,
		basePower: 90,
		category: "Physical",
		name: "Vile Assault",
		pp: 15,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		beforeTurnCallback(pokemon) {
			for (const side of this.sides) {
				if (side.hasAlly(pokemon)) continue;
				side.addSideCondition('vileassault', pokemon);
				const data = side.getSideConditionData('vileassault');
				if (!data.sources) {
					data.sources = [];
				}
				data.sources.push(pokemon);
			}
		},
		onModifyMove(move, source, target) {
			if (target?.beingCalledBack || target?.switchFlag) move.accuracy = true;
		},
		onTryHit(target, pokemon) {
			target.side.removeSideCondition('vileassault');
		},
		condition: {
			duration: 1,
			onBeforeSwitchOut(pokemon) {
				this.debug('Vile Assault start');
				let alreadyAdded = false;
				pokemon.removeVolatile('destinybond');
				for (const source of this.effectState.sources) {
					if (!source.isAdjacent(pokemon) || !this.queue.cancelMove(source) || !source.hp) continue;
					if (!alreadyAdded) {
						this.add('-activate', pokemon, 'move: Vile Assault');
						alreadyAdded = true;
					}
					// Run through each action in queue to check if the Pursuit user is supposed to Mega Evolve this turn.
					// If it is, then Mega Evolve before moving.
					if (source.canMegaEvo || source.canUltraBurst || source.canTerastallize) {
						for (const [actionIndex, action] of this.queue.entries()) {
							if (action.pokemon === source) {
								if (action.choice === 'megaEvo') {
									this.actions.runMegaEvo(source);
								} else if (action.choice === 'terastallize') {
									// Also a "forme" change that happens before moves, though only possible in NatDex
									this.actions.terastallize(source);
								} else {
									continue;
								}
								this.queue.list.splice(actionIndex, 1);
								break;
							}
						}
					}
					this.actions.runMove('vileassault', source, source.getLocOf(pokemon));
				}
			},
		},
		desc: "Hits a switching foe before it leaves the field, skipping the accuracy check.",
		shortDesc: "Hits a switching foe before it leaves the field.",
		target: "normal",
		type: "Poison",
		contestType: "Clever",
	},
	wakeupshock: {
		num: 39,
		accuracy: 100,
		basePower: 80,
		basePowerCallback(pokemon, target, move) {
			if (target.status === 'slp' || target.hasAbility('comatose')) {
				this.debug('BP doubled on sleeping target');
				return move.basePower * 2;
			}
			return move.basePower;
		},
		category: "Physical",
		name: "Wake-Up Shock",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onHit(target) {
			if (target.status === 'slp') target.cureStatus();
		},
		desc: "Power doubles if the target is asleep. If the user has not fainted, the target wakes up.",
		shortDesc: "Power doubles if target is asleep, and wakes it.",
		target: "normal",
		type: "Electric",
		contestType: "Tough",
	},
	nosebombardment: {
		num: 0,
		accuracy: 100,
		basePower: 20,
		category: "Special",
		name: "Nose Bombardment",
		pp: 15,
		priority: 0,
		flags: {protect: 1, nosketch: 1},
		multihit: 3,
		onModifyType(move, source, target) {
			if (!target) return;
			const specialTypes = this.field.getBattlefield().specialTypes;
			let bestPower = 0;
			for (const [type, berry] of [['Steel', 'babiriberry'], ['Rock', 'chartiberry'], ['Electric', 'wacanberry']]) {
				if (!target.runImmunity(type)) continue;
				if (type === 'Electric' && this.field.isBattlefield('glitchfield') && target.species.baseSpecies === 'Genesect' && target.hasItem('shockdrive')) continue;
				if (!this.suppressingAbility(target)) {
					if (type === 'Electric' && target.hasAbility(['voltabsorb', 'lightningrod', 'motordrive'])) continue;
					if (type === 'Rock' && target.hasAbility('coalfurnace')) continue;
				}
				const nose = {...move, type, hit: -1, moveHitData: {}};
				if (specialTypes) nose.category = specialTypes.includes(type) ? 'Special' : 'Physical';
				let power = this.runEvent('BasePower', source, target, nose, move.basePower, true);
				const physical = nose.category === 'Physical';
				const attack = source.getStat(physical ? 'atk' : 'spa');
				const defense = target.getStat(physical ? 'def' : 'spd');
				power = Math.floor(Math.floor((Math.floor(2 * source.level / 5) + 2) * power * attack / defense) / 50) + 2;
				if (physical && source.status === 'brn' && !source.hasAbility('guts')) power *= 0.5;
				let typeMod = 0;
				for (const targetType of target.getTypes()) {
					typeMod += this.runEvent('Effectiveness', target, targetType, nose, this.dex.getEffectiveness(type, targetType));
				}
				if (typeMod <= 0 && target.hasAbility('wonderguard') && !this.suppressingAbility(target)) continue;
				power *= 2 ** typeMod;
				const stab = source.getTypes(false, true).includes(type);
				if (source.terastallized === 'Stellar' && !source.stellarBoostedTypes.includes(type)) {
					power *= stab ? 2 : 1.2;
				} else {
					let multiplier = stab || source.hasType(type) ? 1.5 : 1;
					if (stab && source.terastallized === type) multiplier = 2;
					power *= this.runEvent('ModifySTAB', source, target, nose, multiplier);
				}
				if (typeMod > 0 && target.hasItem(berry) && !target.volatiles['substitute']) {
					if (this.runEvent('TryEatItem', target, null, nose, target.getItem())) power *= target.hasAbility('ripen') ? 0.25 : 0.5;
				} else {
					target.getMoveHitData(nose).typeMod = typeMod;
					power = this.runEvent('ModifyDamage', source, target, nose, power);
				}
				if (power > bestPower) {
					bestPower = power;
					move.type = type;
				}
			}
		},
		shortDesc: "Hits 3 times as Steel, Rock, or Electric. Called by Probopass Crest.",
		target: "normal",
		type: "Normal",
	},

	// Terrains
	// Elemental terrains
	
	electricterrain: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Electric Terrain",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1, metronome: 1},
		terrain: 'electricterrain',
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({spe: 1})
					pokemon.addVolatile('charge')
				},
			},
			fieldItems: {
				cellbattery: {
					onSwitchIn(pokemon) {
						if (!this.field.battlefield && pokemon.boosts.atk < 6) pokemon.useItem();
					},
					onTerrainChange(pokemon) {
						if (!this.field.battlefield && pokemon.boosts.atk < 6) pokemon.useItem();
					},
					onBattlefieldChange(pokemon) {
						if (!this.field.battlefield && pokemon.boosts.atk < 6) pokemon.useItem();
					},
				},
			},
			fieldConditions: {
				spikes: {
					onSwitchIn(pokemon) {
						if (!this.field.battlefield) {
							if (pokemon.hasItem('heavydutyboots') || !this.dex.getImmunity('Electric', pokemon)) return;
							const damage = [0, 3, 4, 6][this.effectState.layers] * pokemon.maxhp / 24;
							this.damage(damage * (2 ** this.dex.getEffectiveness('Electric', pokemon)), pokemon);
							return;
						}
						BaseMoves.spikes.condition!.onSwitchIn!.call(this, pokemon);
					},
				},
				magnetrise: {
					durationCallback(target, source, effect) {
						return 8;
					},
				},
				mudsport: {
					onUpdate(pokemon) {
					if (!this.field.battlefield) {
						this.field.clearTerrain()
						this.field.clearBattlefield()
					};
					},
				},
			},
			fieldMoves: {
				dive: {
					onTryMove(attacker, defender, move) {
						if (attacker.removeVolatile(move.id)) {
							return;
						}
						if (attacker.hasAbility('gulpmissile') && attacker.species.name === 'Cramorant' && !attacker.transformed) {
							var forme = attacker.hp <= attacker.maxhp / 2 ? 'cramorantgorging' : 'cramorantgulping';
							if (!this.field.battlefield) forme = 'cramorantgorging';
							attacker.formeChange(forme, move);
						}
						this.add('-prepare', attacker, move.name);
						if (!this.runEvent('ChargeMove', attacker, defender, move)) {
							return;
						}
						attacker.addVolatile('twoturnmove', defender);
						return null;
					},
				},
				focuspunch: {
					priorityChargeCallback(pokemon) {
						if (!this.field.battlefield) return;
						pokemon.addVolatile('focuspunch');
					},
				},
				electrify: {
					onHit(target) {
						if (this.field.battlefield) return;
						if (target.getTypes().join() === 'Electric' || !target.setType('Electric')) {

							this.add('-fail', target);
							return null;
						}
						this.add('-start', target, 'typechange', 'Electric');
					},
				},
				magneticflux: {
					onHitSide(side, source, move) {
						const targets = side.allies().filter(ally => (ally.hasAbility(['plus', 'minus']) &&
							(!ally.volatiles['maxguard'] || this.runEvent('TryHit', ally, source, move))));
						if (!targets.length) return false;

						let didSomething = false;
						for (const target of targets) {
							let boostValue = (!this.field.battlefield)? 2 : 1
							didSomething = this.boost({def: boostValue, spd: boostValue}, target, source, move, false, true) || didSomething;
						}
						return didSomething;
					},
				},
				tectonicrage: {
					onBasePower(basePower, source, target, move) {
						if (!this.field.battlefield) this.chainModify(1.3);
					},
					onHit() {
						if (!this.field.battlefield) {
							this.field.clearTerrain()
							this.field.clearBattlefield()
						};
					},
					onAfterSubDamage() {
						if (!this.field.battlefield) {
							this.field.clearTerrain()
							this.field.clearBattlefield()
						};
					},
				},
			},
			fieldAbilities: {
				slowstart: {
					onResidual(pokemon) {
						if (pokemon.activeTurns && this.effectState.counter) {
							this.effectState.counter -= this.field.battlefield ? 1 : 2;
							if (this.effectState.counter <= 0) {
								this.add('-end', pokemon, 'Slow Start');
								delete this.effectState.counter;
							}
						}
					},
				},
				battery: {
					onAllyBasePower(basePower, attacker, defender, move) {
						if (attacker === this.effectState.target || move.category !== 'Special') return;
						return this.chainModify(!this.field.battlefield ? 1.5 : [5325, 4096]);
					},
				},
				quickfeet: {
					onModifySpe(spe, pokemon) {
						if (pokemon.status ||(!this.field.battlefield)) {
							return this.chainModify(1.5);
						}
					},
				},
				galvanize: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.typeChangerBoosted === this.effect) return this.chainModify(1.5);
					},
				},
				plus: {
					onModifySpA(spa, pokemon) {
						return this.chainModify(1.5);
					},
				},
				minus: {
					onModifySpA(spa, pokemon) {
						return this.chainModify(1.5);
					},
				},
				comatose: {
					onStart(pokemon) {
						if (this.field.battlefield) this.add('-ability', pokemon, 'Comatose');
					},
					onSetStatus(status, target, source, effect) {
						if (!this.field.battlefield) return;
						if ((effect as Move)?.status) {
							this.add('-immune', target, '[from] ability: Comatose');
						}
						return false;
					},
				},
				gulpmissile: {
					onSourceTryPrimaryHit(target, source, effect) {
						if (effect?.id === 'surf' && source.hasAbility('gulpmissile') && source.species.name === 'Cramorant') {
							var forme = source.hp <= source.maxhp / 2 ? 'cramorantgorging' : 'cramorantgulping';
							if (!this.field.battlefield) forme = 'cramorantgorging';
							source.formeChange(forme, effect);
						}
					},
				},
				static: {
					onDamagingHit(damage, target, source, move) {
						if (this.checkMoveMakesContact(move, source, target)) {
							if ((!this.field.battlefield)? this.randomChance(6, 10) : this.randomChance(3, 10)) {
								source.trySetStatus('par', target);
							}
						}
					},
				},
				teravolt: {
					onModifyMove(move) {
						move.ignoreAbility = true;
						if (move.type === 'Electric' && (!this.field.battlefield)) move.ignoreImmunity = {'Electric': true};
					},
				},
				transistor: {
					onModifyAtk(atk, attacker, defender, move) {
						if (move?.type === 'Electric') return this.chainModify(this.field.battlefield ? [5325, 4096] : 1.6);
					},
					onModifySpA(spa, attacker, defender, move) {
						if (move?.type === 'Electric') return this.chainModify(this.field.battlefield ? [5325, 4096] : 1.6);
					},
				},
				surgesurfer: {
					onModifySpe(spe) {
						return this.chainModify(2);
					},
				},
			},
			fieldSetters: {
				plasmafists: {
					onHit(target, source, move) {
						if (!source.hasItem('everstone')) this.field.setTerrain('electricterrain', source, move);
					},
				},
				iondeluge: {
					onHitField(target, source, move) {
						if (!source.hasItem('everstone')) this.field.setTerrain('electricterrain', source, move);
					},
				},
				stokedsparksurfer: {
					onHit(target, source, move) {
						this.field.setTerrain('electricterrain', source, move);
					},
				},
			},
			bindingDivisors: {thundercage: 6},
			fieldType: 'Electric',
			naturePower: 'Thunderbolt',
			secretPower: {chance: 30, status: 'par'},
			effectType: "Terrain",
			duration: 3,
			durationCallback(source, target, effect) {
				if (source && ['iondeluge', 'stokedsparksurfer', 'plasmafists'].includes(effect?.id || '') && !source.hasItem('everstone')) {
					return effect?.id === 'stokedsparksurfer' ? 3 : source.hasItem('amplifieldrock') ? 6 : 3;
				}
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onSetStatus(status, target, source, effect) {
				if (status.id === 'slp' && target.isGrounded() && !target.isSemiInvulnerable()) {
					if (effect?.id === 'yawn' || (effect.effectType === 'Move' && !effect.secondaries)) {
						this.add('-activate', target, 'move: Electric Terrain');
					}
					return false;
				}
			},
			onTryAddVolatile(status, target) {
				if (!target.isGrounded() || target.isSemiInvulnerable()) return;
				if (status.id === 'yawn') {
					this.add('-activate', target, 'move: Electric Terrain');
					return null;
				}
			},
			onBasePowerPriority: 6,
			onBasePower(basePower, attacker, defender, move) {
				if (move.type === 'Electric' && (attacker.isGrounded() || attacker.volatiles['magnetrise']) && !attacker.isSemiInvulnerable()) {
					if (this.field.isBattlefield('factoryfield')) this.chainModify(1.5 / 1.2);
					else if (this.field.isBattlefield('murkwatersurfacefield') && defender.isGrounded()) this.chainModify(1.5 / 1.3);
					else if (!this.field.isBattlefield(['shortcircuitfield', 'underwaterfield']) && !(this.field.isBattlefield('watersurfacefield') && defender.isGrounded())) {
						this.chainModify(this.field.battlefield ? 1.3 : 1.5);
					}
				}
				if (!this.field.battlefield && move.id === 'tectonicrage') this.chainModify(1.3);
				if (['explosion', 'hurricane', 'muddywater', 'selfdestruct', 'smackdown', 'surf', 'thousandarrows', 'wildboltstorm'].includes(move.id) || (!this.field.battlefield && move.id === 'hydrovortex')) {
					this.debug('electric terrain boost');
					return this.chainModify(1.5);
				}
				if (move.id === 'magnetbomb') return this.chainModify(2);
			},
			onFieldStart(field, source, effect) {
				if (effect?.effectType === 'Ability') {
					this.add('-fieldstart', 'move: Electric Terrain', '[from] ability: ' + effect.name, '[of] ' + source);
				} else {
					this.add('-fieldstart', 'move: Electric Terrain');
				}
			},		
			onModifySpe(spe, pokemon) {
				if (pokemon.hasAbility('steadfast')) return this.chainModify(1.5);
			},
			onSwitchIn(pokemon) {
				if (!this.field.battlefield && pokemon.hasAbility(['electromorphosis', 'lightningrod'])) this.boost({spa: 1}, pokemon);
			},	
			onResidual(target, source, effect) {
				if (target.hasAbility('voltabsorb')) this.heal(target.baseMaxhp / 16);
				if (!this.field.battlefield && target.hasAbility('motordrive')) this.boost({spe: 1});
			},
			onModifyMove(move, pokemon, target) {
				if (['explosion', 'hurricane', 'muddywater', 'selfdestruct', 'smackdown', 'surf', 'thousandarrows'].includes(move.id) || (!this.field.battlefield && move.id === 'hydrovortex')) {
					move.terrainType = 'Electric';
					const original = move.onEffectiveness;
					move.onEffectiveness = function (typeMod, target, type, move) {
						return (original?.call(this, typeMod, target, type, move) ?? typeMod) + this.dex.getEffectiveness('Electric', type);
					};
				}
				if (this.field.battlefield) return;
				if (move.id === 'charge') move.boosts = {spd: 2};
				if (move.id === 'eerieimpulse') move.boosts = {spa: -3};
				if (move.id === 'electroweb') move.secondaries = [{chance: 100, boosts: {spe: -2}}];
				if (move.id === 'paraboliccharge') move.drain = [3, 4];
				if (move.id === 'wildcharge') move.recoil = undefined;
			},
			onChargeMove(pokemon, target, move) {
				if (move.id === 'electroshot' && !this.field.battlefield) return false;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Electric Terrain');
			},
		},
		target: "all",
		type: "Electric",
		zMove: {boost: {spe: 1}},
		contestType: "Clever",
	},
	grassyterrain: {
		inherit: true,
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({def: 1})
					pokemon.addVolatile('ingrain')
				},
			},
			fieldItems: {
				bigroot: {
					onTryHeal(damage, target, source, effect) {
						const heals = ['drain', 'leechseed', 'ingrain', 'aquaring', 'strengthsap'];
						if (heals.includes(effect.id)) {
							return (!this.field.battlefield)? this.chainModify(1.6) : this.chainModify(1.3);
						}
					},
				},
			},
			fieldConditions: {
				ingrain: {
					onResidual(pokemon) {
						const denominator = 8
						this.heal(pokemon.baseMaxhp / denominator);
					},
				},
				leechseed: {
					onResidual(pokemon) {
						const target = this.getAtSlot(pokemon.volatiles['leechseed'].sourceSlot);
						if (!target || target.fainted || target.hp <= 0) {
							this.debug('Nothing to leech into');
							return;
						}
						let modifier = 1;
						var damage = this.damage(pokemon.baseMaxhp * modifier / 8, pokemon, target);
						if (damage) {
							if (!this.field.battlefield) damage *= 1.3;
							this.heal(damage, target, pokemon);
						}
					},
				},
			},
			fieldMoves: {
				razorwind: {
					onTryMove: null,
					onModifyMove(move, pokemon, target) {
						move.flags.charge = undefined;
					},
				},
				floralhealing: {
					onHit(target, source) {
						let success = false;
						if (!this.field.battlefield) {
							success = !!this.heal(this.modify(target.baseMaxhp, 0.75));
						} else success = !!this.heal(Math.ceil(target.baseMaxhp * 0.5));
						if (success && !target.isAlly(source)) {
							target.staleness = 'external';
						}
						if (!success) {
							this.add('-fail', target, 'heal');
							return this.NOT_FAIL;
						}
						return success;
					},
				},
				synthesis: {
					onHit(pokemon) {
						let factor = 0.5;
						switch (pokemon.effectiveWeather()) {
						case 'sunnyday':
						case 'desolateland':
							factor = 0.667;
							break;
						case 'raindance':
						case 'primordialsea':
						case 'sandstorm':
						case 'hail':
						case 'snowscape':
							factor = 0.25;
							break;
						}
						if (!this.field.battlefield) factor = 0.75;
						const success = !!this.heal(this.modify(pokemon.maxhp, factor));
						if (!success) {
							this.add('-fail', pokemon, 'heal');
							return this.NOT_FAIL;
						}
						return success;
					},
				},
				naturesmadness: {
					damageCallback(pokemon, target) {
						if (!this.field.battlefield) return this.clampIntRange(Math.floor(target.getUndynamaxedHP()*3 / 4), 1);
						return this.clampIntRange(Math.floor(target.getUndynamaxedHP() / 2), 1);
					},
				},
			},
			fieldAbilities: {
				leafguard: {
					onSetStatus(status, target, source, effect) {
						if ((effect as Move)?.status) {
							this.add('-immune', target, '[from] ability: Leaf Guard');
						}
						return false;
					},
					onTryAddVolatile(status, target) {
						if (status.id !== 'yawn') return;
						this.add('-immune', target, '[from] ability: Leaf Guard');
						return null;
					},
				},
				cottondown: {
					onDamagingHit(damage, target, source, move) {
						let activated = false;
						for (const pokemon of this.getAllActive()) {
							if (pokemon === target || pokemon.fainted) continue;
							if (!activated) {
								this.add('-ability', target, 'Cotton Down');
								activated = true;
							}
							if (!this.field.battlefield) {
								this.boost({spe: -2}, pokemon, target, null, true);
							} else {
								this.boost({spe: -1}, pokemon, target, null, true);
							}
						}
					},
				},
				harvest: {
					onResidual(pokemon) {
						if (this.field.isWeather(['sunnyday', 'desolateland']) || (!this.field.battlefield) || this.randomChance(1, 2)) {
							if (pokemon.hp && !pokemon.item && this.dex.items.get(pokemon.lastItem).isBerry) {
								pokemon.setItem(pokemon.lastItem);
								pokemon.lastItem = '';
								this.add('-item', pokemon, pokemon.getItem(), '[from] ability: Harvest');
							}
						}
					},
				},
				overgrow: {
					onModifyAtk(atk, attacker, defender, move) {
						if (move.type === 'Grass' && (attacker.hp <= attacker.maxhp / 3 || (!this.field.battlefield))) {
							this.debug('Overgrow boost');
							let modifier = 1.5;
							return this.chainModify(modifier);
						}
					},
					onModifySpA(atk, attacker, defender, move) {
						if (move.type === 'Grass' && (attacker.hp <= attacker.maxhp / 3 || (!this.field.battlefield))) {
							this.debug('Overgrow boost');
							let modifier = 1.5;
							return this.chainModify(modifier);
						}
					},
				},
				desolateland: {
					onStart(source) {
						this.field.setWeather('desolateland');
						if (!this.field.battlefield) this.field.setBattlefield('desertfield');
					},
				},
				grasspelt: {
					onModifyDef(pokemon) {
						return this.chainModify(1.5);
					},
				},
				wildfire: {
					onResidual(pokemon) {
						for (const foe of pokemon.foes()) {
							if (foe.hasType('Fire')) continue;
							let divisor = (foe.status === 'brn' && !(foe.species.id === 'suicune' && foe.hasItem('suicunecrest'))) ||
								pokemon.volatiles['partiallytrapped']?.sourceEffect?.id === 'firespin' ? 8 : 16;
							if (!this.field.battlefield) divisor = 6;
							this.damage(foe.baseMaxhp / divisor, foe, pokemon);
						}
					},
				},
			},
			fieldSetters: {
				bloomdoom: {
					onHit(target, source, move) {
						this.field.setTerrain('grassyterrain', source, move);
					},
				},
			},
			bindingDivisors: {snaptrap: 6},
			fieldType: 'Grass',
			naturePower: 'Energy Ball',
			secretPower: {chance: 30, status: 'slp'},
			effectType: "Terrain",
			duration: 3,
			durationCallback(source, target, effect) {
				if (this.field.isBattlefield(['forestfield', 'bewitchedwoodsfield'])) return 8;
				if (effect?.id === 'bloomdoom' && !source?.hasItem('everstone')) {
					return 3;
				}
				if (source?.hasItem(['amplifieldrock', 'terrainextender'])) {
					return 8;
				}
				return 5;
			},
			onFieldStart(field, source, effect) {
				this.field.terrainState.flooding = 0;
				if (effect && effect.effectType === 'Ability') {
					this.add('-fieldstart', 'move: Grassy Terrain', '[from] ability: ' + effect, '[of] ' + source);
				} else {
					this.add('-fieldstart', 'move: Grassy Terrain');
				}
			},
			onBasePower(basePower, attacker, defender, move) {
				if (move.type === 'Grass' && attacker.isGrounded()) {
					this.debug('grassy terrain boost');
					if (this.field.isBattlefield('corruptedcavefield')) this.chainModify(1.5 / 1.2);
					else if (this.field.isBattlefield('swampfield') || this.field.battlefieldState.growth === 3) this.chainModify(1.5 / 1.3);
					else if (this.field.battlefieldState.growth === 2) this.chainModify(1.5 / 1.1);
					else if (!this.field.isBattlefield(['forestfield', 'bewitchedwoodsfield']) && !(this.field.battlefieldState.growth >= 4)) {
						this.chainModify(this.field.battlefield ? 1.3 : 1.5);
					}
				}
				if (!this.field.battlefield && move.type === 'Fire' && defender.isGrounded()) {
					this.debug('grassy terrain boost');
					return this.chainModify(1.5);
				}
				if (['fairywind', 'gust', 'icywind', 'ominouswind', 'razorwind', 'silverwind', 'twister'].includes(move.id) || (!this.field.battlefield && move.id === 'grassknot')) {
					this.debug('grassy terrain boost');
					return this.chainModify(1.5)
				}
				if (this.field.battlefield) return;
				const weakenedMoves = ['earthquake', 'bulldoze', 'magnitude'];
				if (['muddywater', 'surf'].includes(move.id)) this.chainModify(0.5);
				if (weakenedMoves.includes(move.id) && defender.isGrounded() && !defender.isSemiInvulnerable()) {
					this.debug('move weakened by grassy terrain');
					return this.chainModify(0.5);
				}
				if (['sludgewave', 'aciddownpour'].includes(move.id)) {
					return this.chainModify(1.3)
				}
				if ((move.id === 'surf' && this.field.terrainState.flooding >= 2) || (move.id === 'muddywater' && this.field.terrainState.flooding >= 1)) {
					return this.chainModify(1.3)
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'growth' && !this.field.battlefield && this.field.isTerrain('grassyterrain')) move.boosts = {atk: 2, spa: 2};
				if (this.field.battlefield) return;
				if (['absorb', 'megadrain', 'gigadrain', 'hornleech'].includes(move.id)) {
					move.drain = [3,4]
				}
				if (move.id === 'coil') move.boosts = {atk: 2, def: 2, accuracy: 2};
				if (move.id === 'cottonspore') move.boosts = {spe: -3};
				if (move.id === 'grasswhistle') move.accuracy = 80 ;
				if (move.id === 'worryseed') move.boosts = {atk: -1};
			},
			onAfterMove(source, target, move) {
				if (this.field.battlefield || !source.moveThisTurnResult) return;
				if (move.id === 'surf') this.field.terrainState.flooding += 1;
				if (move.id === 'muddywater') this.field.terrainState.flooding += 2; 
				let field = '';
				if (this.field.terrainState.flooding >= 3) field = 'swampfield';
				else if (['sludgewave', 'aciddownpour'].includes(move.id)) {
					this.hint('The grassy terrain was corroded!')
					field = 'corrosivefield';
				}
				if (field && this.field.setBattlefield(field, source)) {
					this.field.battlefieldState.duration = this.effectState.duration;
					this.field.clearTerrain();
				}
			},
			onResidualOrder: 5,
			onResidualSubOrder: 2,
			onResidual(pokemon) {
				if (!this.field.battlefield && pokemon.hasAbility('sapsipper')) this.heal(pokemon.baseMaxhp / 16, pokemon, pokemon);
				if (pokemon.isGrounded() && !pokemon.isSemiInvulnerable()) {
					this.heal(pokemon.baseMaxhp / 16, pokemon, pokemon);
				} else {
					this.debug(`Pokemon semi-invuln or not grounded; Grassy Terrain skipped`);
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onWeatherChange(pokemon) {
				if (!this.field.battlefield && this.field.isWeather('desolateland') && this.field.setBattlefield('desertfield', pokemon)) {
					this.field.battlefieldState.duration = this.effectState.duration;
					this.field.clearTerrain();
				}
			},
			onFieldEnd() {
				this.add('-fieldend', 'move: Grassy Terrain');
			},
		},
	},
	mistyterrain: {
		inherit: true,
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({spd: 1})
					this.actions.useMove('wish', pokemon, {target: pokemon})
				},
			},
			fieldConditions: {
				aquaring: {
					onResidual(pokemon) {
						(!this.field.battlefield)? this.heal(pokemon.baseMaxhp / 8) : this.heal(pokemon.baseMaxhp / 16);
					},
				},
				wish: {
					onStart(pokemon, source) {
						this.effectState.hp = (!this.field.battlefield)? source.maxhp * 3 / 4 : source.maxhp / 2;
						this.effectState.startingTurn = this.getOverflowedTurnCount();
						if (this.effectState.startingTurn === 255) {
							this.hint(`In Gen 8+, Wish will never resolve when used on the ${this.turn}th turn.`);
						}
					},
				},
			},
			fieldAbilities: {
				marvelscale: {
					onModifyDef(def, pokemon) {
						return this.chainModify(1.5);
					},
				},
				pastelveil: {
					onAnyModifyDamage(damage, source, target, move) {
						if ((target === this.effectState.target || target.isAlly(this.effectState.target)) && move.type === 'Poison') {
							this.debug('Pastel Veil weaken');
							return this.chainModify(0.5);
						}
					},
				},
				pixilate: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.typeChangerBoosted === this.effect) return this.chainModify(1.5);
					},
				},
				soulheart: {
					onAnyFaint() {
						(!this.field.battlefield)? this.boost({spa: 1, spd: 1}, this.effectState.target) : this.boost({spa: 1}, this.effectState.target);
					},
				},
			},
			fieldSetters: {
				mist: {
					onHitSide(side, source, move) {
						if (!source.hasItem('everstone')) this.field.setTerrain('mistyterrain', source, move);
					},
				},
			},
			fieldType: 'Fairy',
			naturePower: 'Mist Ball',
			secretPower: {chance: 30, boosts: {spa: -1}},
			effectType: "Terrain",
			duration: 3,
			durationCallback(source, target, effect) {
				if (source && effect?.id === 'mist' && !source.hasItem('everstone')) {
					return source.hasItem('amplifieldrock') ? 6 : 3;
				}
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onSetStatus(status, target, source, effect) {
				if (!target.isGrounded() || target.isSemiInvulnerable()) return;
				if (effect && ((effect as Move).status || effect?.id === 'yawn')) {
					this.add('-activate', target, 'move: Misty Terrain');
				}
				return false;
			},
			onTryAddVolatile(status, target, source, effect) {
				if (!target.isGrounded() || target.isSemiInvulnerable()) return;
				if (status.id === 'confusion') {
					if (effect.effectType === 'Move' && !effect.secondaries) this.add('-activate', target, 'move: Misty Terrain');
					return null;
				}
			},
			onBasePowerPriority: 6,
			onBasePower(basePower, attacker, defender, move) {
				if (move.id === 'hydrosteam') this.chainModify(1.5);
				if (!this.field.battlefield && move.type === 'Dragon') {
					this.debug('misty terrain weaken');
					this.chainModify(0.5);
				}
				if (move.type === 'Fairy') {
					this.debug('misty terrain boost');
					if (this.field.isBattlefield('starlightarenafield') && (!this.field.effectiveWeather() || this.field.isWeather('deltastream'))) {
						this.chainModify(1.5 / 1.3);
					} else if (!this.field.isBattlefield(['fairytalefield', 'bewitchedwoodsfield']) &&
						!(move.category === 'Special' && this.field.isBattlefield(['blessedfield', 'deuxfinalisfield']))) {
						this.chainModify(this.field.battlefield ? 1.3 : 1.5);
					}
				}
				if (['aurasphere', 'clearsmog', 'doomdesire', 'icywind', 'magicalleaf', 'mistball', 'moongeistbeam', 'mysticalfire', 'silverwind', 'smog', 'springtidestorm', 'steameruption', 'strangesteam'].includes(move.id)) {
					this.debug('misty terrain boost');
					this.chainModify(1.5);
				}
				if (this.field.battlefield) return;
				if (['darkpulse', 'nightdaze', 'shadowball'].includes(move.id)) {
					this.debug('misty terrain weaken');
					return this.chainModify(0.5)
				}
				if (['bleakwindstorm', 'gust', 'hurricane', 'razorwind', 'supersonicskystrike', 'twister', 'aciddownpour'].includes(move.id)) {
					this.debug('misty terrain boost');
					return this.chainModify(1.3)
				}
				if (['clearsmog', 'smog'].includes(move.id) && this.field.terrainState.corrosion >= 1) {
					return this.chainModify(1.3)
				}
			},	
			onModifyMove(move, pokemon, target) {
				if (this.field.battlefield) return;
				if (move.id === 'aromaticmist') move.boosts = {spd: 2};
				if (move.id === 'cosmicpower') move.boosts = {def: 2, spd: 2};
				if (move.id === 'sweetkiss') move.accuracy = 100;
				if (move.id === 'sweetscent') move.boosts = {def: -1, spd: -1, evasion: -2};
			},
			onAfterMove(source, target, move) {
				if (!source.moveThisTurnResult && !(move.id === 'poisongas' && move.hit)) return;
				if (['bleakwindstorm', 'defog', 'gust', 'hurricane', 'razorwind', 'supersonicskystrike', 'tailwind', 'twister', 'whirlwind'].includes(move.id)) return void this.field.clearTerrain();
				if (this.field.battlefield) return;
				if (['clearsmog', 'corrosivegas', 'poisongas', 'smog'].includes(move.id)) this.field.terrainState.corrosion += 1;
				if (move.id === 'aciddownpour') this.field.terrainState.corrosion += 2; 
				if (this.field.terrainState.corrosion >= 2 && this.field.setBattlefield('corrosivemistfield', source)) {
					this.field.battlefieldState.duration = this.effectState.duration;
					this.field.clearTerrain();
				}
			},
			onTryMove(target, source, effect) {
				if (this.field.battlefield) return;
				if (['explosion', 'mindblown', 'selfdestruct'].includes(effect?.id)) {
					this.attrLastMove('[still]');
					this.add('cant', this.effectState.target, 'field: Misty Terrain', effect, '[of] ' + target);
					return false;
				}
			},
			onModifySpDPriority: 10,
			onModifySpD(spd, pokemon) {
				if (pokemon.hasType('Fairy')) {
					return this.modify(spd, 1.5);
				}
			},
			onResidualOrder: 5,
			onResidualSubOrder: 4,
			onResidual(pokemon) {
				if (pokemon.hasAbility('dryskin')) this.heal(pokemon.baseMaxhp / 16);
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility('watercompaction')) this.boost({def: 2});
			},
			onFieldStart(field, source, effect) {
				this.field.terrainState.corrosion = 0;
				if (effect?.effectType === 'Ability') {
					this.add('-fieldstart', 'move: Misty Terrain', '[from] ability: ' + effect.name, '[of] ' + source);
				} else {
					this.add('-fieldstart', 'move: Misty Terrain');
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'Misty Terrain');
			},
		},
	},
	volcanicfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Volcanic Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'volcanicfield',
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({atk: 1, spa: 1, spe: 1})
					pokemon.addVolatile('partiallytrapped', pokemon, this.dex.getActiveMove('firespin'));
					if (pokemon.volatiles['partiallytrapped']) pokemon.volatiles['partiallytrapped'].duration = 5;
				},
			},
			fieldAbilities: {
				firemane: {
					onModifyAtk(stat, attacker, defender, move) {
						if (move.type === 'Fire') return this.chainModify(2);
					},
					onModifySpA(stat, attacker, defender, move) {
						if (move.type === 'Fire') return this.chainModify(2);
					},
				},
				flareboost: {
					onBasePower(basePower, attacker, defender, move) {
						if (move.category === 'Special') return this.chainModify(1.5);
					},
				},
				blaze: {
					onModifyAtk(atk, attacker, defender, move) {
						if (move.type === 'Fire') {
							this.debug('Blaze boost');
							return this.chainModify(1.5);
						}
					},
					onModifySpA(atk, attacker, defender, move) {
						if (move.type === 'Fire') {
							this.debug('Blaze boost');
							return this.chainModify(1.5);
						}
					},
				},
				iceface: {
					onSwitchIn(pokemon) {
						this.add('-activate', pokemon, 'ability: Ice Face');
						this.effectState.busted = true;
					},
				},
				coalfurnace: {
					onResidual(pokemon) {
						pokemon.addVolatile('coalfurnace');
						this.boost({spe: 1}, pokemon);
					},
				},
			},
			statusShields: ['burningbulwark'],
			pledges: ['grasspledge', 'firepledge'],
			bindingDivisors: {firespin: 6},
			fieldType: 'Fire',
			naturePower: 'Flamethrower',
			secretPower: {chance: 30, status: 'brn'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePowerPriority: 6,
			onBasePower(basePower, attacker, defender, move) {
				if (move.type === 'Fire' && attacker.isGrounded() && !attacker.isSemiInvulnerable()) {
					this.debug('volcanic field boost');
					return this.chainModify(1.5);
				}
				if (move.type === 'Ice' || (move.type === 'Grass' && defender.isGrounded() && !defender.isSemiInvulnerable())) {
					this.debug('volcanic field weaken');
					return this.chainModify(0.5);
				}
				if (['clearsmog', 'smog'].includes(move.id)) return this.chainModify(2);
				if (['rockslide', 'smackdown', 'thousandarrows', 'infernalparade'].includes(move.id)) return this.chainModify(1.5);
				if ([
					'continentalcrush', 'sandtomb', 
					'defog', 'gust', 'hurricane', 'razorwind', 'supersonicskystrike', 'tailwind', 'twister', 'whirlwind',
					'hydrovortex', 'muddywater', 'oceanicoperetta', 'sparklingaria', 'surf', 'waterpledge', 'watersport', 'waterspout',
					'sludgewave'
					].includes(move.id)) return this.chainModify(1.3);
			},
			onModifyMove(move, pokemon, target) {
				if (['clearsmog', 'smog', 'rockslide', 'smackdown', 'thousandarrows'].includes(move.id)) move.fieldType = 'Fire';
				if (move.id === 'smokescreen') move.boosts = {accuracy: -2}
				if (move.id === 'willowisp') move.accuracy = 100;
			},
			onAfterMove(source, target, move) {
				if (!source.moveThisTurnResult) return;
				if ([
					'continentalcrush', 'sandtomb', 
					'defog', 'gust', 'hurricane', 'razorwind', 'supersonicskystrike', 'tailwind', 'twister', 'whirlwind',
					'hydrovortex', 'muddywater', 'oceanicoperetta', 'sparklingaria', 'surf', 'waterpledge', 'watersport', 'waterspout',
					'sludgewave'
					].includes(move.id)) this.field.setBattlefield('cavefield', source);
			},
			onUpdate(pokemon) {
				if (pokemon.status === 'frz') {
					this.add('-activate', pokemon, 'field: Volcanic Field');
					pokemon.cureStatus();
				}
			},
			onImmunity(type, pokemon) {
				if (type === 'frz') return false;
			},
			onSwitchIn(pokemon) {
				if (pokemon.ability === 'magmaarmor') this.boost({def: 1});
			},
			onResidualOrder: 9,
			onResidual(pokemon) {
				if (pokemon.hasAbility('flashfire')) pokemon.addVolatile('flashfire');
				if (pokemon.hasAbility('steamengine')) this.boost({spe: 1});
				if (pokemon.lastMoveUsed?.id === 'burnup' && pokemon.hasType('???')) {
					pokemon.setType(pokemon.getTypes(true).map(type => type === '???' ? 'Fire' : type));
					this.add('-start', pokemon, 'typechange', pokemon.getTypes().join('/'), '[from] field: Volcanic Field');
				}
				if (this.field.isWeather(['sandstorm', 'raindance', 'primordialsea'])) this.field.setBattlefield('cavefield');
				if (!pokemon.hasType('Fire') && pokemon.isGrounded() && !pokemon.volatiles['dig'] && !pokemon.volatiles['dive'] &&
					!pokemon.volatiles['aquaring'] && !pokemon.hasAbility(['flamebody', 'flareboost', 'flashfire', 'heatproof', 'magicguard', 'magmaarmor', 'waterbubble', 'waterveil'])) {
					if (pokemon.hasAbility('wellbakedbody')) {
						this.boost({def: 1}, pokemon);
					} else {
						let mult = 2 ** this.dex.getEffectiveness('Fire', pokemon);
						if (pokemon.hasAbility(['fluffy', 'grasspelt', 'icebody', 'leafguard'])) mult *= 2;
						if (pokemon.volatiles['tarshot']) mult *= 2;
						this.damage(pokemon.baseMaxhp * mult / 8, pokemon);
						if (pokemon.hp && pokemon.hasAbility('thermalexchange')) this.boost({atk: 1}, pokemon);
					}
				}
			},
			onTryAddVolatile(status, target, source, effect) {
				if (effect?.id === 'ragingfury' && status.id === 'confusion') {
					this.add('-activate', target, 'field: Volcanic Field');
					return false;
				}
			},
			onSetWeather(target, source, weather) {
				if (['hail', 'snowscape'].includes(weather.id)) return false;
			},
			onFieldStart() {
				if (this.field.isWeather(['hail', 'snowscape'])) this.field.clearWeather();
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Volcanic Field');
			},
		},
		target: "all",
		type: "Fire",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	corrosivemistfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Corrosive Mist Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'corrosivemistfield',
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({atk: 1, spa: 1})
					pokemon.trySetStatus('tox', pokemon)
				},
			},
			fieldConditions: {
				aquaring: {
					onResidual(pokemon) {
						if (!pokemon.hasType(['Steel', 'Poison'])) return this.damage(pokemon.baseMaxhp / 16);
						this.heal(pokemon.baseMaxhp / 16);
					},
				},
			},
			fieldAbilities: {
				toxicchain: {
					onSourceDamagingHit(damage, target, source, move) {
						if (!target.hasType(['Poison', 'Steel'])) {
							return BaseAbilities.toxicchain.onSourceDamagingHit!.call(this, damage, target, source, move);
						}
						if (!target.status && !target.hasAbility('shielddust') && !target.hasItem('covertcloak') && this.randomChance(3, 10)) {
							target.setStatus('tox', source, this.effect, true);
						}
					},
				},
				aftermath: {
					onDamagingHit(damage, target, source, move) {
						if (!target.hp && this.checkMoveMakesContact(move, source, target, true)) {
							this.damage(source.baseMaxhp / 2, source, target);
						}
					},
				},
				merciless: {
					onModifyCritRatio(critRatio, source, target) {
						if (target) return 5;
					},
				},
				toxicboost: {
					onBasePower(basePower, attacker, defender, move) {
						if (move.category === 'Physical') {
							return this.chainModify(1.5);
						}
					},
				},
			},
			blockedTerrains: ['mistyterrain'],
			fieldType: 'Poison',
			naturePower: 'Corrosive Gas',
			secretPower: {chance: 30, status: 'psn'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onAfterMove(source, target, move) {
				if (!source.moveThisTurnResult) return;
				if (move.id === 'gravity'){
					 this.field.setBattlefield('corrosivefield');
					 this.hint('The toxic mist collected on the ground!')
					}
				if (move.id === 'seedflare'){
						this.field.clearBattlefield();
					this.field.setTerrain('mistyterrain', source);
						this.hint('The polluted mist was purified!')
					}
				if (['bleakwindstorm', 'defog', 'gust', 'hurricane', 'razorwind', 'supersonicskystrike', 'tailwind', 'twister', 'whirlwind'].includes(move.id)){
					this.field.clearBattlefield()
					this.hint('The mist was blown away!')
				}
				if (['burningjealousy', 'eruption', 'explosion', 'firepledge', 'flameburst', 'heatwave', 'incinerate', 'infernooverdrive', 'lavaplume', 'mindblown', 'searingshot', 'selfdestruct'].includes(move.id)){
					this.field.clearBattlefield()
					let damp = false;
					for (const poke of this.getAllActive()) {
						if (this.toID(poke.ability) === ('damp' as ID)) {
							damp = true;
							break;
						}
					}
					if (damp) return;
					for (const poke of this.getAllActive()) {
						if (poke.hasAbility('flashfire') || poke.isProtected() || poke.isSemiInvulnerable() || poke.volatiles['commanding'] ||
							poke.side.getSideCondition('wideguard') || poke.side.getSideCondition('matblock')) continue;
						const survive = poke.hp === poke.maxhp && (poke.hasAbility('sturdy') || poke.volatiles['endure']);
						this.damage(survive ? poke.hp - 1 : poke.hp, poke, source, this.effect);
					}
					this.hint('The toxic mist combusted!')
				}
			},
			onBasePower(basepower, source, target, move) {
				if (move.id === 'mistyexplosion' && source.isGrounded() && !this.field.isTerrain('mistyterrain')) this.chainModify(1.5);
				if (move.type === 'Fire'){ 
					this.chainModify(1.5);
					this.hint('The toxic mist caught flame!')
				}
				if (source.hasAbility('corrosion')) this.chainModify(1.5);
				if (['acidspray', 'appleacid', 'bubble', 'bubblebeam', 'clearsmog', 'smog', 'sparklingaria'].includes(move.id)) this.chainModify(1.5)
				if (['bleakwindstorm', 'burningjealousy', 'eruption', 'explosion', 'firepledge', 'flameburst', 'gust',
					'heatwave', 'hurricane', 'incinerate', 'infernooverdrive', 'lavaplume', 'mindblown', 'razorwind',
					'searingshot', 'seedflare', 'selfdestruct', 'supersonicskystrike', 'twister'].includes(move.id)) this.chainModify(1.3);
				},
			onModifyMove(move, pokemon, target) {
				if ((move.type === 'Flying' && move.category === 'Special') || ['appleacid', 'bubble', 'bubblebeam', 'energyball', 'mistyexplosion', 'sparklingaria'].includes(move.id)) move.fieldType = 'Poison';
				if (['barbbarrage', 'venoshock'].includes(move.id)) move.onBasePower = function () { return this.chainModify(2); };
				if (move.id === 'venomdrench') move.onHit = function (target, source, move) {
					return !!this.boost({atk: -1, spa: -1, spe: -1}, target, source, move);
				};
				if (move.id === 'corrosivegas') move.onHit = function (target, source) {
					const item = target.takeItem(source);
					if (!item) return false;
					this.add('-enditem', target, item.name, '[from] move: Corrosive Gas', '[of] ' + source);
					this.boost({atk: -1, def: -1, spa: -1, spd: -1, spe: -1}, target, source);
				};
				if (move.id === 'acidarmor') move.boosts = {def: 3};
				if (move.id === 'smokescreen') move.boosts = {accuracy: -2};
				if (move.id === 'toxic') move.accuracy = 100;
				if (['floralhealing', 'lifedew'].includes(move.id)) move.secondaries = [{chance: 100, status: 'psn'}];
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility('watercompaction')) this.boost({def: 2});
			},
			onResidualOrder: 9,
			onResidual(pokemon) {
				let ngas = false;
				for (const poke of this.getAllActive()) {
					if (this.toID(poke.ability) === ('neutralizinggas' as ID)) {
						ngas = true;
						break;
					}
				}
				if (!ngas && pokemon.trySetStatus('psn')) {
					this.hint(`${pokemon.name} was poisoned by the corrosive mist!`)
				}
				if (pokemon.hasAbility('dryskin')) {
					if (pokemon.hasType('Poison')) this.heal(pokemon.baseMaxhp / 8);
					else if (!pokemon.hasType('Steel')) this.damage(pokemon.baseMaxhp / 8);
				}
				if (!['psn', 'tox'].includes(pokemon.status) && (pokemon.hasAbility('poisonheal') ||
					(pokemon.species.id === 'zangoose' && pokemon.hasItem('zangoosecrest')))) {
					this.heal(pokemon.baseMaxhp / 8 );
					this.hint(`${pokemon.name} was healed by poison!`)
				}
			},
			onFieldStart() {
				if (this.field.isWeather(['hail', 'snowscape'])) this.field.clearWeather();
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Corrosive Mist Field');
			},
		},
		target: "all",
		type: "Poison",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	icyfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Icy Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'icyfield',
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({spe: 2})
					if (pokemon.isGrounded()) this.damage(pokemon.baseMaxhp / [8, 8, 6, 4][pokemon.side.sideConditions['spikes']?.layers || 0], pokemon);
				},
			},
			fieldItems: {
				empoleoncrest: {
					onModifySpe(spe, pokemon) {
						if (pokemon.species.id !== 'empoleon') return;
						return this.chainModify(2)
					},
				},
			},
			fieldAbilities: {
				icebody: {
					onResidual(target) {
						this.heal(target.baseMaxhp / 16);
					},
				},
				slushrush: {
					onModifySpe(spe, pokemon) {
						return this.chainModify(2);
					},
				},
				snowcloak: {
					onModifyAccuracy(accuracy, target) {
						if (typeof accuracy !== 'number') return;
						this.debug('Snow Cloak - decreasing accuracy');
						return this.chainModify([3277, 4096]);
					},
				},
				liquidvoice: {
					onModifyType(move, pokemon) {
						if (move.flags['sound'] && !pokemon.volatiles['dynamax']) {
							move.type = 'Ice';
						}
					},
				},
				refrigerate: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.typeChangerBoosted === this.effect) return this.chainModify(1.5);
					},
				},
			},
			fieldConditions: {
				hail: {
					durationCallback(source, effect) {
						return 8;
					},
				},
				snowscape: {
					durationCallback(source, target, effect) {
						return 8;
					},
				},
				brn: {
					onResidual(pokemon) {
						let modifier = 32;
						this.damage(pokemon.baseMaxhp / modifier);
					},
				},
			},
			subLayers: ['cavefield', 'watersurfacefield', 'murkwatersurfacefield'],
			fieldType: 'Ice',
			naturePower: 'Ice Beam',
			secretPower: {chance: 30, status: 'frz'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basepower, source, target, move) {
				if (move.id === 'chillingwater') this.chainModify(1.5);
				if (move.type === 'Ice' || move.id === 'bittermalice'){
					this.chainModify(1.5);
					this.hint('The cold strengthened the attack!')
				}
				if (move.type === 'Fire' || ['hydrosteam', 'scald', 'steameruption'].includes(move.id)){
					this.chainModify(0.5);
					this.hint('The cold softened the attack...')
				}
				if (['burningjealousy', 'eruption', 'firepledge', 'flameburst', 'heatwave',
					'incinerate', 'infernooverdrive', 'lavaplume', 'magmadrift',
					'mindblown', 'ragingfury', 'searingshot'].includes(move.id)) this.chainModify(1.3);
				if (move.id === 'steameruption' || (['hydrosteam', 'matchagotcha', 'scald'].includes(move.id) && this.field.battlefieldState.melting >= 1)) this.chainModify(1.3)
			},
			onEffectiveness(typeMod, target, type, move) {
				if (type === 'Ice' && typeMod > 0 && target?.hasAbility('icescales') && !this.suppressingAbility(target)) typeMod = 0;
				return move.fieldType ? typeMod + this.dex.getEffectiveness(move.fieldType, type) : typeMod;
			},
			onModifyDef(def, target, source, move) {
				if (this.field.isWeather('hail') && target.hasType('Ice')) return this.chainModify(1.5);
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'matchagotcha') move.drain = [13, 20];
				if (move.type === 'Rock') move.fieldType = 'Ice';
				if (move.id === 'auroraveil') move.onTry = undefined;
				if (move && move.id === 'bittermalice') {
					move.secondaries?.push({
					chance: 10,
					status: 'frz',
				});
				}

			},
			onAfterMove(source, target, move) {
				if (source.moveThisTurnResult !== false && ((move.flags.contact && this.dex.moves.get(move.id).priority > 0) ||
					['defensecurl', 'feint', 'iceball', 'icespinner', 'lunge', 'rollout', 'spinout', 'steamroller'].includes(move.id))) {
					this.boost({spe: 1}, source);
				}
				if (['bulldoze', 'earthquake', 'fissure', 'magnitude', 'tectonicrage'].includes(move.id)) {
					this.hint('The quake broke up the ice into spiky pieces!')
					for (const side of this.sides) {
						side.addSideCondition('spikes');
					}
				}
				if (!source.moveThisTurnResult) return;
				if (['hydrosteam', 'matchagotcha', 'scald'].includes(move.id)) {
					this.field.battlefieldState.melting += 1;
					this.hint('Parts of the ice melted!')
				}
				if (move.id === 'steameruption') this.field.battlefieldState.melting += 2; 
				if (this.field.battlefieldState.melting >= 2) {
					this.hint('The hot water melted the ice!')
					this.field.setBattlefield(this.field.battlefieldState.subLayer || 'watersurfacefield', source);
				}
				if (['burningjealousy', 'eruption', 'firepledge', 'flameburst', 'heatwave',
					'incinerate', 'infernooverdrive', 'lavaplume', 'magmadrift',
					'mindblown', 'ragingfury', 'searingshot'].includes(move.id)){ 
					this.field.setBattlefield(this.field.battlefieldState.subLayer || 'cavefield', source);
					this.hint('The ice melted away!')
				}
				if (['bulldoze', 'dive', 'earthquake', 'fissure', 'magnitude', 'tectonicrage'].includes(move.id) &&
					['murkwatersurfacefield', 'watersurfacefield'].includes(this.field.battlefieldState.subLayer)) this.field.setBattlefield(this.field.battlefieldState.subLayer, source);
			},
			onFieldStart() {
				this.field.battlefieldState.melting = 0;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Icy Field');
			},
		},
		target: "all",
		type: "Ice",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	watersurfacefield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Water Surface Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'watersurfacefield',
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({spd: 1})
					this.actions.useMove('aquaring', pokemon, {target: pokemon})
				},
			},
			fieldMoves: {
				dive: {
					onTryMove(attacker, defender, move) {
						if (attacker.removeVolatile(move.id)) {
							return;
						}
						if (attacker.hasAbility('gulpmissile') && attacker.species.name === 'Cramorant' && !attacker.transformed) {
							attacker.formeChange('cramorantgulping', move);
						}
						this.add('-prepare', attacker, move.name);
						if (!this.runEvent('ChargeMove', attacker, defender, move)) {
							return;
						}
						attacker.addVolatile('twoturnmove', defender);
						return null;
					},
				},
			},
			fieldConditions: {
				spikes: {
					onSwitchIn(pokemon) {
						pokemon.side.removeSideCondition('spikes');
					},
				},
				toxicspikes: {
					onSwitchIn(pokemon) {
						pokemon.side.removeSideCondition('toxicspikes');
					},
				},
				aquaring: {
					onResidual(pokemon) {
						this.heal(pokemon.baseMaxhp / 8);
					},
				},
			},
			fieldAbilities: {
				gulpmissile: {
					onSourceTryPrimaryHit(target, source, effect) {
						if (effect?.id === 'surf' && source.hasAbility('gulpmissile') && source.species.name === 'Cramorant') {
							source.formeChange('cramorantgulping', effect);
						}
					},
				},
				hydration: {
					onResidual(pokemon) {
						if (pokemon.status) {
							this.debug('hydration');
							this.add('-activate', pokemon, 'ability: Hydration');
							pokemon.cureStatus();
						}
					},
				},
				schooling: {
					onStart(pokemon) {
						if (pokemon.baseSpecies.baseSpecies !== 'Wishiwashi' || pokemon.level < 20 || pokemon.transformed) return;
						if (pokemon.species.id === 'wishiwashi') {
							pokemon.formeChange('Wishiwashi-School');
						}
					},
					onResidual(pokemon) {
						if (
							pokemon.baseSpecies.baseSpecies !== 'Wishiwashi' || pokemon.level < 20 ||
							pokemon.transformed || !pokemon.hp
						) return;
						if (pokemon.species.id === 'wishiwashi') {
							pokemon.formeChange('Wishiwashi-School');
						}
					},
				},
				surgesurfer: {
					onModifySpe(spe, pokemon) {
						if (pokemon.isGrounded() || this.field.isTerrain('electricterrain')) return this.chainModify(2);
					},
				},
				swiftswim: {
					onModifySpe(spe, pokemon) {
						if (pokemon.isGrounded() || ['raindance', 'primordialsea'].includes(pokemon.effectiveWeather())) return this.chainModify(2);
					},
				},
				torrent: {
					onModifyAtk(atk, attacker, defender, move) {
						if (move.type === 'Water' && (attacker.isGrounded() || attacker.hp <= attacker.maxhp / 3)) {
							this.debug('Torrent boost');
							return this.chainModify(1.5);
						}
					},
					onModifySpA(atk, attacker, defender, move) {
						if (move.type === 'Water' && (attacker.isGrounded() || attacker.hp <= attacker.maxhp / 3)) {
							this.debug('Torrent boost');
							return this.chainModify(1.5);
						}
					},
				},
				waterveil: {
					onUpdate(pokemon) {
						if (pokemon.status === 'brn' || pokemon.status) {
							this.add('-activate', pokemon, 'ability: Water Veil');
							pokemon.cureStatus();
						}
					},
					onSetStatus(status, target, source, effect) {
						this.add('-immune', target, '[from] ability: Water Veil');
						return false;
					},
				},
				foamspray: {
					onDamagingHit(damage, target) {
						const def = -2;
						for (const pokemon of target.adjacentFoes().concat(target.adjacentAllies())) this.boost({def}, pokemon, target);
					},
				},
			},
			bindingDivisors: {whirlpool: 6},
			fieldType: 'Water',
			naturePower: 'Whirlpool',
			secretPower: {chance: 30, boosts: {spe: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basepower, source, target, move) {
				if (move.id === 'tripledive') this.chainModify(1.2);
				if (move.type === 'Water'){ 
					this.chainModify(1.5);
					this.hint('The water strengthened the attack!')
				}
				if (move.type === 'Electric' && target.isGrounded()){ 
					this.chainModify(1.5);
					this.hint('The water conducted the attack!')
				}
				if (move.type === 'Fire' && target.isGrounded()){ 
					this.chainModify(0.5);
					this.hint('The water deluged the attack...')
				}
				if (move.priority > 0 && source.hasAbility('propellertail')) {
					this.chainModify(1.5);
				}
				if (['dive', 'hydrovortex', 'muddywater', 'octazooka', 'originpulse', 'surf', 'whirlpool'].includes(move.id)){ 
					this.chainModify(1.2);
					this.hint('The attack rode the current!')
				}
				if (move.id === 'sludgewave') {
					this.chainModify(1.2)
					this.hint('Poison spread through the water!')
				}
				if (['aciddownpour', 'anchorshot', 'dive', 'gravapple', 'gravity', 'tripledive',
					'blizzard', 'glaciate', 'subzeroslammer'].includes(move.id)) {
					this.chainModify(1.3)
				}
				if (move.id === 'sludgewave' && this.field.battlefieldState.pollution > 0) {
					this.chainModify(1.3)
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'ceaselessedge') {
					delete move.onAfterHit;
					delete move.onAfterSubDamage;
				}
				if (move.id === 'takeheart') move.onHit = function (pokemon) {
					const boosted = !!this.boost({spa: 2, spd: 2});
					return pokemon.cureStatus() || boosted;
				};
				if (move.id === 'dive') move.condition = {}; // hoping this doesn't break dive
				if (move.id === 'shoreup') move.type = 'Water';
				if (move.id === 'splash') {
					move.target = 'normal'
					move.boosts = {accuracy: -1}
				}
				if (move.id === 'wavecrash') move.recoil = [1,4];
			},
			onTryMove(source, target, move) {
				if (move.type === 'Ground') {
					this.hint('...But there was no solid ground to attack from!')
					this.add('-activate', source, 'field: Water Surface Field');
					return null
				}
				if (['spikes', 'toxicspikes'].includes(move.id)) {
					this.hint('...The spikes sank into the water and vanished!')
					this.add('-activate', source, 'field: Water Surface Field');
					return null
				}
			},
			onAfterMove(source, target, move) {
				if (move.id === 'lifedew') this.actions.useMove('aquaring', source);
				if (!source.moveThisTurnResult) return;
				if (move.id === 'sludgewave') this.field.battlefieldState.pollution += 1;
				if (move.id === 'aciddownpour') this.field.battlefieldState.pollution += 2; 
				if (this.field.battlefieldState.pollution >= 2) {
					this.hint('The water was polluted!')
					this.field.setBattlefield('murkwatersurfacefield');
				}
				if (move.id === 'anchorshot') {
					this.hint('The battle was pulled underwater!')
					this.field.setBattlefield('underwaterfield')
				}
				if (['dive', 'gravapple', 'gravity', 'tripledive'].includes(move.id)) {
					this.hint('The battle sank into the depths!')
					this.field.setBattlefield('underwaterfield')
				}
				if (['blizzard', 'glaciate', 'subzeroslammer'].includes(move.id)) {
					this.hint('The water froze over!')
					this.field.setBattlefield('icyfield')
				}
			},
			onModifySpe(spe, pokemon) {
				if (pokemon.isGrounded() && !pokemon.hasType('Water') && !pokemon.hasAbility(['surgesurfer', 'swiftswim'])) {
					return this.chainModify(0.75);
				}
			},
			onFieldStart() {
				this.field.battlefieldState.pollution = 0;
			},
			onResidualOrder: 5,
			onResidual(pokemon) {
				if (pokemon.hasAbility('dryskin') && pokemon.isGrounded()) {
					this.hint(`${pokemon.name}'s Dry Skin was healed by the water!`)
					this.heal(pokemon.baseMaxhp / 16);
				}
				if (pokemon.hasAbility('waterabsorb') && pokemon.isGrounded()) {
					this.hint(`${pokemon.name} absorbed some of the water!`)
					this.heal(pokemon.baseMaxhp / 16);
				}
				if (pokemon.hasAbility('steamengine')) {
					this.boost({spe: 1});
				}
				if (pokemon.hasAbility('watercompaction') && pokemon.isGrounded()) {
					this.boost({def: 2});
				}
				if (pokemon.volatiles['tarshot']) {
					this.hint(`${pokemon.name} was cleansed of Tar Shot!`)
					pokemon.removeVolatile('tarshot')
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Water Surface Field');
			},
		},
		target: "all",
		type: "Water",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	underwaterfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Underwater Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'underwaterfield',
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({spe: 1})
					this.actions.useMove('soak', pokemon, {target: pokemon})
				},
			},
			fieldMoves: {
				dive: {
					onTryMove(attacker, defender, move) {
						if (attacker.removeVolatile(move.id)) {
							return;
						}
						if (attacker.hasAbility('gulpmissile') && attacker.species.name === 'Cramorant' && !attacker.transformed) {
							attacker.formeChange('cramorantgulping', move);
						}
						this.add('-prepare', attacker, move.name);
						if (!this.runEvent('ChargeMove', attacker, defender, move)) {
							return;
						}
						attacker.addVolatile('twoturnmove', defender);
						return null;
					},
				},
			},
			fieldConditions: {
				aquaring: {
					onResidual(pokemon) {
						this.heal(pokemon.baseMaxhp / 8);
					},
				},
			},
			fieldAbilities: {
				gulpmissile: {
					onDamagingHit(damage, target, source, move) {
						if (!source.hp || !source.isActive || target.isSemiInvulnerable()) return;
						if (['cramorantgulping', 'cramorantgorging'].includes(target.species.id)) {
							var typeMod = this.clampIntRange(target.runEffectiveness(this.dex.getActiveMove('bubblebeam')), -6, 6);
							this.damage(target.maxhp * Math.pow(2, typeMod) / 8);
							if (target.species.id === 'cramorantgulping') {
								this.boost({def: -1}, source, target, null, true);
							} else {
								source.trySetStatus('par', target, move);
							}
							target.formeChange('cramorant', move);
						}
					},
					onSourceTryPrimaryHit(target, source, effect) {
						if (effect?.id === 'surf' && source.hasAbility('gulpmissile') && source.species.name === 'Cramorant') {
							source.formeChange('cramorantgulping', effect);
						}
					},
				},
				hydration: {
					onResidual(pokemon) {
						if (pokemon.status) {
							this.debug('hydration');
							this.add('-activate', pokemon, 'ability: Hydration');
							pokemon.cureStatus();
						}
					},
				},
				schooling: {
					onStart(pokemon) {
						if (pokemon.baseSpecies.baseSpecies !== 'Wishiwashi' || pokemon.level < 20 || pokemon.transformed) return;
						if (pokemon.species.id === 'wishiwashi') {
							pokemon.formeChange('Wishiwashi-School');
						}
					},
					onResidual(pokemon) {
						if (
							pokemon.baseSpecies.baseSpecies !== 'Wishiwashi' || pokemon.level < 20 ||
							pokemon.transformed || !pokemon.hp
						) return;
						if (pokemon.species.id === 'wishiwashi') {
							pokemon.formeChange('Wishiwashi-School');
						}
					},
				},
				swiftswim: {
					onModifySpe(spe, pokemon) {
						return this.chainModify(2);
					},
				},
				torrent: {
					onModifyAtk(atk, attacker, defender, move) {
						if (move.type === 'Water') {
							this.debug('Torrent boost');
							return this.chainModify(1.5);
						}
					},
				},
				waterveil: {
					onUpdate(pokemon) {
						if (pokemon.status === 'brn' || pokemon.status) {
							this.add('-activate', pokemon, 'ability: Water Veil');
							pokemon.cureStatus();
						}
					},
					onSetStatus(status, target, source, effect) {
						this.add('-immune', target, '[from] ability: Water Veil');
						return false;
					},
				},
			},
			blockedTerrains: true,
			restoreOnResume: true,
			blocksCombinations: true,
			bindingDivisors: {whirlpool: 6},
			fieldType: 'Water',
			naturePower: 'Water Pulse',
			secretPower: {chance: 30, boosts: {atk: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basepower, source, target, move) {
				if (move.id === 'jetpunch') this.chainModify(1.5);
				if (move.type === 'Electric') {
					this.chainModify(2)
					this.hint('The water super-conducted the attack!')
				}
				if (move.type === 'Water') {
					this.chainModify(1.5)
					this.hint('The water strengthened the attack!')
				}
				if (move.type !== 'Water' && move.fieldType !== 'Water' && !source.hasType('Water') && move.category === 'Physical' && !source.hasAbility(['eelevate', 'steelworker', 'swiftswim'])) {
					this.chainModify(0.5)
				}
				if (source.hasAbility('propellertail') && move.priority > 0) this.chainModify(1.5)
				if (['anchorshot', 'dragondarts'].includes(move.id)) {
					this.chainModify(2);
					this.hint('From the depths!')
				}
				if (move.id === 'waterpulse') {
					this.chainModify(1.5);
					this.hint('Jet-streamed!')
				}
				if (['bounce', 'fly', 'dive', 'tripledive', 'skydrop', 'aciddownpour'].includes(move.id)) {
					this.chainModify(1.3)
				}
				if (move.id === 'sludgewave' && this.field.battlefieldState.pollution > 0) {
					this.chainModify(1.3)
				}
			},
			onModifySpe(spe, pokemon) {
				if (!pokemon.hasType('Water') && !pokemon.hasAbility(['eelevate', 'steelworker', 'swiftswim'])) this.chainModify(0.5);
			},
			onModifyMove(move, pokemon, target) {
				if (move.type === 'Ground' || ['dragondarts', 'gravapple'].includes(move.id)) move.fieldType = 'Water';
				if (move.id === 'takeheart') move.onHit = function (pokemon) {
					const boosted = !!this.boost({spa: 2, spd: 2});
					return pokemon.cureStatus() || boosted;
				};
				if (move.id === 'whirlpool') move.secondaries = [{chance: 100, volatileStatus: 'confusion'}];
				if (move.type === 'Electric') move.accuracy = true;
				if (move.id === 'dive') move.condition = {}; // hoping this doesn't break dive
				if (move.id === 'wavecrash') move.recoil = [1,4];
			},
			onEffectiveness(typeMod, target, type, move) {
				if (move.type === 'Water' && type === 'Water') return 0;
				if (move.fieldType && type !== 'Water') return typeMod + this.dex.getEffectiveness(move.fieldType, type);
			},
			onAfterMove(source, target, move) {
				if (!source.moveThisTurnResult) return;
				if (move.id === 'sludgewave') this.field.battlefieldState.pollution += 1;
				if (move.id === 'aciddownpour') this.field.battlefieldState.pollution += 2;
				if (this.field.battlefieldState.pollution >= 2) {
					this.hint('The grime sank beneath the battlers! The water was polluted!')
					this.field.setBattlefield('murkwatersurfacefield', source);
					for (const pokemon of this.getAllActive()) {
						if (!pokemon.hasType(['Poison', 'Steel'])) pokemon.faint();
					}
				}
				if (['bounce', 'dive', 'fly', 'shoreup', 'skydrop', 'tripledive'].includes(move.id)) {
					this.hint('The battle resurfaced!')
					this.field.setBattlefield('watersurfacefield')
				}
			},
			onFieldStart() {
				if (this.field.terrain) this.field.clearTerrain();
				this.field.battlefieldState.pollution = 0;
				if (this.field.weather) {
					this.field.clearWeather()
					this.hint(`You're too deep to notice the weather!`)
				}
			},
			onResidualOrder: 5,
			onResidual(pokemon) {
				if (pokemon.hasAbility('dryskin')) {
					this.heal(pokemon.baseMaxhp/16)
					this.hint(`${pokemon.name}'s Dry Skin was healed by the water!`)
				}
				if (pokemon.hasAbility('waterabsorb')) {
					this.heal(pokemon.baseMaxhp/16)
					this.hint(`${pokemon.name} absorbed some of the water!`)
				}
				if (!pokemon.hasType('Water') && !pokemon.hasAbility(['dryskin', 'magicguard', 'stormdrain', 'swiftswim', 'waterabsorb']) && this.dex.getEffectiveness('Water', pokemon) > 0) {
					let mult = 2 ** this.dex.getEffectiveness('Water', pokemon);
					if (pokemon.hasAbility(['magmaarmor', 'flamebody'])) mult *= 2;
					this.damage(pokemon.baseMaxhp * mult / 8);
					this.hint(`${pokemon.name} struggled in the water!`)
				}
				if (pokemon.hasAbility('steamengine')) this.boost({spe: 1})
				if (pokemon.hasAbility('watercompaction')) this.boost({def: 2});
				if (pokemon.volatiles['tarshot']) pokemon.removeVolatile('tarshot');
			},
			onSetWeather() {
				return false;
			},
			onTryMove(source, target, move) {
				if (['spicyextract', 'tarshot'].includes(move.id) || (move.type === 'Fire' && move.category !== 'Status')) return false;
			},
			onTryBoost(boost, target, source, effect) {
				if (effect.id === 'octolock') { boost.def = -2; boost.spd = -2; }
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Underwater Field');
			},
		},
		target: "all",
		type: "Water",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	murkwatersurfacefield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Murkwater Surface Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'murkwatersurfacefield',
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({spe: 1})
					this.actions.useMove('aquaring', pokemon, {target: pokemon})
					pokemon.trySetStatus('tox', pokemon);
				},
			},
			fieldConditions: {
				spikes: {
					onSwitchIn(pokemon) {
						pokemon.side.removeSideCondition('spikes');
					},
				},
				toxicspikes: {
					onSwitchIn(pokemon) {
						pokemon.side.removeSideCondition('toxicspikes');
					},
				},
			},
			fieldAbilities: {
				merciless: {
					onModifyCritRatio(critRatio, source, target) {
						if (target) return 5;
					},
				},
				toxicboost: {
					onBasePower(basePower, attacker, defender, move) {
						if (move.category === 'Physical' && (attacker.isGrounded() || attacker.status === 'psn' || attacker.status === 'tox')) {
							return this.chainModify(1.5);
						}
					},
				},
				schooling: {
					onStart(pokemon) {
						if (pokemon.baseSpecies.baseSpecies !== 'Wishiwashi' || pokemon.level < 20 || pokemon.transformed) return;
						if (pokemon.species.id === 'wishiwashi') {
							pokemon.formeChange('Wishiwashi-School');
						}
					},
					onResidual(pokemon) {
						if (
							pokemon.baseSpecies.baseSpecies !== 'Wishiwashi' || pokemon.level < 20 ||
							pokemon.transformed || !pokemon.hp
						) return;
						if (pokemon.species.id === 'wishiwashi') {
							pokemon.formeChange('Wishiwashi-School');
						}
					},
				},
				surgesurfer: {
					onModifySpe(spe, pokemon) {
						if (pokemon.isGrounded() || this.field.isTerrain('electricterrain')) return this.chainModify(2);
					},
				},
				swiftswim: {
					onModifySpe(spe, pokemon) {
						if (pokemon.isGrounded() || ['raindance', 'primordialsea'].includes(pokemon.effectiveWeather())) return this.chainModify(2);
					},
				},
				gooey: {
					onDamagingHit(damage, target, source, move) {
						if (this.checkMoveMakesContact(move, source, target, true)) {
							this.add('-ability', target, 'Gooey');
							let boostVal = -2;
							this.boost({spe: boostVal}, source, target, null, true);
						}
					},
				},
				liquidooze: {
					onSourceTryHeal(damage, target, source, effect) {
						this.debug("Heal is occurring: " + target + " <- " + source + " :: " + effect.id);
						const canOoze = ['drain', 'leechseed', 'strengthsap'];
						if (canOoze.includes(effect.id)) {
							const damageMod = 2;
							this.damage(damage*damageMod);
							return 0;
						}
					},
				},
				stench: {
					onModifyMove(move) {
						if (move.category !== "Status") {
							this.debug('Adding Stench flinch');
							if (!move.secondaries) move.secondaries = [];
							for (const secondary of move.secondaries) {
								if (secondary.volatileStatus === 'flinch') return;
							}
							const chanceMod = 2
							move.secondaries.push({
								chance: 10*chanceMod,
								volatileStatus: 'flinch',
							});
						}
					},
				},
				foamspray: {
					onDamagingHit(damage, target) {
						const def = -2;
						for (const pokemon of target.adjacentFoes().concat(target.adjacentAllies())) this.boost({def}, pokemon, target);
					},
				},
			},
			fieldType: 'Poison',
			naturePower: 'Sludge Wave',
			secretPower: {chance: 30, status: 'psn'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (['Water', 'Poison'].includes(move.type)) this.chainModify(1.5);
				if (['mudbarrage', 'mudbomb', 'mudshot', 'mudslap', 'thousandwaves', 'appleacid', 'smackdown', 'acid', 'acidspray', 'brine'].includes(move.id)){
					this.chainModify(1.5)
					this.hint('The toxic water strengthened the attack!')
				}
				if (move.type === 'Electric' && target.isGrounded()){
					this.chainModify(1.3)
					this.hint('The toxic water conducted the attack!')
				}
				if (['whirlpool', 'blizzard', 'glaciate', 'subzeroslammer'].includes(move.id)) this.chainModify(1.3)
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'ceaselessedge') {
					delete move.onAfterHit;
					delete move.onAfterSubDamage;
				}
				if (move.id === 'sludgewave') move.fieldType = 'Water';
				else if (move.type === 'Water' || ['mudbarrage', 'mudbomb', 'mudshot', 'mudslap', 'thousandwaves', 'appleacid', 'smackdown'].includes(move.id)) move.fieldType = 'Poison';
				if (['barbbarrage', 'venoshock'].includes(move.id)) move.onBasePower = function () { return this.chainModify(2); };
				if (move.id === 'venomdrench') move.onHit = function (target, source, move) {
					return !!this.boost({atk: -1, spa: -1, spe: -1}, target, source, move);
				};
				if (['mudbarrage', 'mudbomb', 'mudshot', 'mudslap', 'shoreup', 'thousandwaves'].includes(move.id)) move.type = 'Water';
				if (move.id === 'acidarmor') move.boosts = {def: 3};
				if (['lifedew', 'tarshot'].includes(move.id)) move.status = toID('psn');
			},
			onTryMove(source, target, move) {
				if (move.type === 'Ground') {
					this.hint('...But there was no solid ground to attack from!')
					this.add('-activate', source, 'field: Murkwater Surface Field');
					return null
				}
				if (['spikes', 'toxicspikes'].includes(move.id)) {
					this.hint('...The spikes sank into the water and vanished!')
					this.add('-activate', source, 'field: Murkwater Surface Field');
					return null
				}
			},
			onFieldStart() {
				this.field.battlefieldState.tidyUp = 0;
			},
			onAfterMove(source, target, move) {
				if (source.moveThisTurnResult === false) return;
				if (move.id === 'tidyup' && ++this.field.battlefieldState.tidyUp >= 2) this.field.setBattlefield('watersurfacefield', source);
				if (move.id === 'whirlpool') {
					this.hint('The maelstrom flushed out the poison!')
					this.field.setBattlefield('watersurfacefield')
				}
				if (move.id === 'purify') {
					this.hint('the attack cleared the waters!')
					this.field.setBattlefield('watersurfacefield')
				}
				if (['blizzard', 'glaciate', 'subzeroslammer'].includes(move.id)) {
					this.hint('The toxic water froze over!')
					this.field.setBattlefield('icyfield')
				}
			},
			onModifySpe(spe, pokemon) {
				if (pokemon.isGrounded() && !pokemon.hasType('Water') && !pokemon.hasAbility(['surgesurfer', 'swiftswim'])) {
					this.chainModify(0.75)
				}
			},
			onResidualOrder: 5,
			onResidual(pokemon) {
				if (!pokemon.hasType(['Steel', 'Poison']) && (pokemon.isGrounded() || pokemon.volatiles['dive']) &&
					!pokemon.hasAbility(['magicguard', 'immunity', 'pastelveil', 'poisonheal', 'surgesurfer', 'toxicboost', 'wonderguard']) &&
					!(pokemon.species.id === 'zangoose' && pokemon.hasItem('zangoosecrest'))) {
					let mult = 2 ** this.dex.getEffectiveness('Poison', pokemon);
					if (pokemon.hasAbility(['dryskin', 'flamebody', 'magmaarmor', 'waterabsorb'])) mult *= 2;
					this.damage(pokemon.baseMaxhp * mult / (pokemon.volatiles['dive'] ? 2 : 8));
					this.hint(`${pokemon.name} was hurt by the toxic water!!`)
				}
				if (pokemon.hasType('Poison') && pokemon.isGrounded() && pokemon.hasAbility(['dryskin', 'waterabsorb'])) {
					this.heal(pokemon.baseMaxhp / 8)
					this.hint(`${pokemon.name} was healed by the poisoned water!`)
				}
				if (pokemon.isGrounded() && !['psn', 'tox'].includes(pokemon.status) && (pokemon.hasAbility('poisonheal') ||
					(pokemon.species.id === 'zangoose' && pokemon.hasItem('zangoosecrest')))) {
					this.heal(pokemon.baseMaxhp / 8, pokemon);
				}
				if (pokemon.hasAbility('watercompaction') && pokemon.isGrounded()) this.boost({def: 2});
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Murkwater Surface Field');
			},
		},
		target: "all",
		type: "Poison",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	dragonsdenfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Dragons Den Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'dragonsdenfield',
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({spa: 1})
					pokemon.addVolatile('flashfire')
				},
			},
			fieldItems: {
				amuletcoin: {
					onSetStatus(status, target, source, effect) {
						if ((effect as Move)?.status) {
							this.add('-immune', target, '[from] item: Amulet Coin');
						}
						return false;
					},
				},
			},
			fieldConditions: {
				stealthrock: {
					onSwitchIn(pokemon) {
						if (pokemon.hasItem('heavydutyboots')) return;
						const effectiveness = this.dex.getEffectiveness('Fire', pokemon);
						this.damage(pokemon.maxhp * (2 ** effectiveness) / 8, pokemon);
						return;
					},
				},
			},
			fieldAbilities: {
				dragonize: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.typeChangerBoosted === this.effect) return this.chainModify(1.5);
					},
				},
				dragonsmaw: {
					onModifyAtk(stat, attacker, defender, move) {
						if (move.type === 'Dragon') return this.chainModify(2);
					},
					onModifySpA(stat, attacker, defender, move) {
						if (move.type === 'Dragon') return this.chainModify(2);
					},
				},
				marvelscale: {
					onModifyDef(def, pokemon) {
						return this.chainModify(1.5);
					},
				},
				berserk: {
					onAfterMoveSecondary(target, source, move) {
						this.effectState.checkedBerserk = true;
						if (!source || source === target || !target.hp || !move.totalDamage) return;
						const lastAttackedBy = target.getLastAttackedBy();
						if (!lastAttackedBy) return;
						const damage = move.multihit && !move.smartTarget ? move.totalDamage : lastAttackedBy.damage;
						if (target.hp <= target.maxhp / 2 && target.hp + damage > target.maxhp / 2) {
							const boostVal = 2
							this.boost({spa: boostVal}, target, target);
						}
					},
				},
				shedskin: {
					onResidual(pokemon) {
						if (pokemon.hp && pokemon.status) {
							this.debug('shed skin');
							this.add('-activate', pokemon, 'ability: Shed Skin');
							if (pokemon.cureStatus()) {
								pokemon.heal(pokemon.baseMaxhp/4)
								this.boost({def: -1, spd: -1, spa: 1, spe: 1})
								this.hint(`${pokemon.name}'s scaled sheen glimmers brightly!`)
							}
						}
					},
				},
			},
			blockedTerrains: true,
			bindingDivisors: {magmastorm: 6},
			fieldType: 'Dragon',
			naturePower: 'Dragon Pulse',
			secretPower: {chance: 30, status: 'brn'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.type === 'Ice') this.chainModify(0.5);
				if (['makeitrain', 'terastarstorm'].includes(move.id)) this.chainModify(1.5);
				if (move.type === 'Dragon') {
					this.chainModify(1.5)
					this.hint('The draconic energy boosted the attack!')
				}
				if (move.type === 'Fire') {
					this.chainModify(1.5)
					this.hint(`The lava's heat boosted the flame!`)
				}
				if (move.type === 'Water') {
					this.chainModify(0.5)
					this.hint(`The lava's heat softened the attack...`)
				}
				if (['smackdown', 'thousandarrows'].includes(move.id)) {
					this.chainModify(2)
				}
				if (move.id === 'payday') {
					this.chainModify(1.5)
					this.hint('Sparkling treasure!')
				}
				if (['dragonascent', 'mistball', 'lusterpurge'].includes(move.id)) {
					this.chainModify(2)
					this.hint('The draconic energy boosted the attack!')
				}
				if (['rockclimb', 'strength'].includes(move.id)) {
					this.chainModify(1.5)
				}
				if (['diamondstorm', 'matrixshot', 'powergem'].includes(move.id)) {
					this.chainModify(1.5)
					this.hint('Sparkling treasure!')
				}
				if (['earthpower', 'lavaplume', 'magmastorm', 'magmadrift', 'shelltrap'].includes(move.id)) {
					this.chainModify(1.5)
					this.hint('The lava strengthened the attack!')
				}
				if (move.id === 'megakick') {
					this.chainModify(1.5)
					this.hint('Trial of the Dragon!!!')
				}
				if (move.id === 'stompingtantrum') {
					this.chainModify(1.5)
					this.hint('Wrath of the Dragon!!!')
				}
				if (['glaciate', 'hydrovortex', 'mistball', 'oceanicoperetta', 'subzeroslammer'].includes(move.id)) {
					this.chainModify(1.3)
				}
			},
			onTryMove(source, target, move) {
				if (move.terrain || move.battlefield) {
					this.hint(`The draconic power blocked the terrain...`)
					return null
				}
			},
			onTryHit(target, source, move) {
				if (target !== source && (move.type === 'Fire' || move.fieldType === 'Fire') && target.hasAbility('magmaarmor') && !this.suppressingAbility(target)) {
					this.add('-immune', target, '[from] ability: Magma Armor');
					return null;
				}
			},
			onAfterMove(source, target, move) {
				if (source.moveThisTurnResult === false) return;
				if (['glaciate', 'hydrovortex', 'oceanicoperetta', 'subzeroslammer'].includes(move.id)) {
					this.hint('The lava solidified!');
					this.field.setBattlefield('cavefield', source);
				}
				if (move.id === 'mistball') {
					this.hint('The mist-ical energy altered the surroundings!')
					this.field.setBattlefield('fairytalefield')
				}
			},
			onEffectiveness(typeMod, target, type, move) {
				if (move.fieldType) typeMod += this.dex.getEffectiveness(move.fieldType, type);
				if (target && !this.suppressingAbility(target) && ((type === 'Steel' && target.hasAbility('goodasgold')) ||
					(type === 'Dragon' && target.hasAbility('multiscale')))) {
					if (move.fieldType && this.dex.getEffectiveness(move.fieldType, type) > 0) typeMod--;
					if (this.dex.getEffectiveness(move, type) > 0 || (move.id === 'venamskiss' && type === 'Steel')) typeMod--;
				}
				return typeMod;
			},
			onModifyCritRatio(ratio, source) {
				if (source.volatiles['dragoncheer']) return ratio + 1;
			},
			onModifyMove(move, pokemon, target) {
				if (['rockclimb', 'smackdown', 'strength', 'thousandarrows'].includes(move.id)) move.fieldType = 'Fire';
				if (move.id === 'scaleshot' && move.self?.boosts) delete move.self.boosts.def;
				if (move.id === 'clangoroussoul') {
					move.boosts = {atk: 2, def: 2, spa: 2, spd: 2, spe: 2};
					move.onTry = source => source.hp * 2 > source.maxhp;
					move.onHit = pokemon => { this.directDamage(pokemon.maxhp / 2, pokemon); };
				}
				if (move.id === 'ficklebeam') move.onBasePower = function (basePower, pokemon) {
					if (this.randomChance(1, 2)) {
						this.attrLastMove('[anim] Fickle Beam All Out');
						this.add('-activate', pokemon, 'move: Fickle Beam');
						return this.chainModify(2);
					}
				};
				if (['rockclimb', 'strength'].includes(move.id)) {
					move.type = 'Rock';
				}
				if (['bounce', 'fly'].includes(move.id)) move.condition = {};
				if (move.id === 'dragondance') move.boosts = {atk: 2, spe: 2}
				if (move.id === 'dragonrush') move.accuracy = 100;
				if (move.id === 'coil') move.boosts = {atk: 2, def: 2, accuracy: 2}
				if (move.id === 'nobleroar') move.boosts = {atk: -2, spa: -2}
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility('magmaarmor')) this.boost({def: 1, spd: 1})
				if (pokemon.hasAbility('shellarmor')) this.boost({def: 1})
			},
			onModifyDef(def, pokemon) {
				if (pokemon.hasType('Dragon')) this.chainModify(1.3)
			},
			onModifySpD(spd, pokemon) {
				if (pokemon.hasType('Dragon')) this.chainModify(1.3)
			},
			onSetWeather(target, source, weather) {
				if (['hail', 'snowscape'].includes(weather.id)) return false;
			},
			onFieldStart() {
				if (this.field.isWeather(['hail', 'snowscape'])) {
					this.field.clearWeather()
					this.hint('The hail is melting in the heat...')
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Dragons Den Field');
			},
		},
		target: "all",
		type: "Dragon",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	frozendimensionalfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Frozen Dimensional Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'frozendimensionalfield',
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({spe: 2})
					pokemon.addVolatile('torment')
				},
			},
			fieldItems: {
				goldenapple: {
					onAfterMoveSecondarySelf(pokemon, target, move) {
						if (pokemon.species.id === 'pangoro' && move.totalDamage) this.heal(move.totalDamage / 4, pokemon);
					},
				},
				souldew: {
					onEffectiveness(typeMod, target, type, move) {
						if (!target || !['Latios', 'Latias'].includes(target.species.baseSpecies)) return;
						if (['Dark', 'Ghost'].includes(move.type)) return type === target.getTypes()[0] ? -1 : 0;
					},
					onBasePower(basePower, source, target, move) {
						if (!['Latios', 'Latias'].includes(source.species.baseSpecies)) return;
						if (['Dragon', 'Psychic'].includes(move.type)) return this.chainModify([4915, 4096]);
						if (move.type === 'Dark') return this.chainModify(1.5);
					},
				},
				nevermeltice: {
					onSourceModifyAtk(atk, source, target, move) {
						if (move?.type === 'Fire') return this.chainModify(0.66);
					},
					onSourceModifySpA(spa, source, target, move) {
						if (move?.type === 'Fire') return this.chainModify(0.66);
					},
				},
				empoleoncrest: {
					onModifySpe(spe, pokemon) {
						if (pokemon.species.id !== 'empoleon') return;
						return this.chainModify(2)
					},
				},
			},
			fieldAbilities: {
				blaze: {
					onModifyAtk: null,
					onModifySpA: null,
				},
				iceface: {
					onDamage(damage, target, source, effect) {
						if (effect?.effectType === 'Move' && target.species.id === 'eiscue') {
							this.add('-activate', target, 'ability: Ice Face');
							this.effectState.busted = true;
							return 0;
						}
					},
				},
				icebody: {
					onResidual(target) {
						this.heal(target.baseMaxhp / 16);
					},
				},
				slushrush: {
					onModifySpe(spe, pokemon) {
						return this.chainModify(2);
					},
				},
				snowcloak: {
					onModifyAccuracy(accuracy, target) {
						if (typeof accuracy !== 'number') return;
						this.debug('Snow Cloak - decreasing accuracy');
						return this.chainModify([3277, 4096]);
					},
				},
				refrigerate: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.typeChangerBoosted === this.effect) return this.chainModify(1.5);
					},
				},
				flamebody: {
					onDamagingHit: null,
				},
				flareboost: {
					onBasePower: null,
				},
				flashfire: {
					onTryHit: null,
					onUpdate(pokemon) {
						if (pokemon.volatiles['flashfire']) pokemon.removeVolatile('flashfire');
					},
				},
				magmaarmor: {
					onUpdate(pokemon) {
					},
					onImmunity: null,
				},
				solarpower: {
					onModifySpA: null,
					onWeather: null,
				},
				hungerswitch: {
					onResidual(pokemon) {
						if (pokemon.species.baseSpecies !== 'Morpeko' || pokemon.terastallized) return;
						let targetForme = pokemon.species.name === 'Morpeko' ? 'Morpeko-Hangry' : 'Morpeko';
						targetForme = 'Morpeko-Hangry';
						if (pokemon.species.name != targetForme) pokemon.formeChange(targetForme);
					},
				},
			},
			fieldConditions: {
				hail: {
					durationCallback(source, effect) {
						return 8;
					},
					onWeather(target) {
						const damageMod = 2
						this.damage(target.baseMaxhp * damageMod / 16);
					},
				},
			},
			blockedTerrains: true,
			restoreOnResume: true,
			amuletBlocksCrit: true,
			blocksCombinations: true,
			fieldType: 'Ice',
			naturePower: 'Ice Beam',
			secretPower: {chance: 30, status: 'frz'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.type === 'Ghost') this.chainModify(1.3);
				if (move.type === 'Dark') {
					this.chainModify(1.5)
					this.hint('The darkness is here...')
				}
				if (move.type === 'Ice') {
					this.chainModify(1.5)
					this.hint('The dimension mutated the ice!')
				}
				if (['bitterblade', 'bittermalice', 'blackholeeclipse', 'fierywrath', 'freezingglare', 'lashout', 'outrage',
					'rage', 'ragingfury', 'roaroftime', 'stompingtantrum', 'thrash'].includes(move.id)) {
					this.chainModify(1.5)
					this.hint('The rage continues.')
				}
				if (['darkpulse', 'hydropump', 'muddywater', 'nightslash', 'surf', 'waterpulse', 'hyperspacehole', 'hyperspacefury'].includes(move.id)) {
					this.chainModify(1.2)
				}
				if (['eruption', 'infernooverdrive', 'lavaplume'].includes(move.id) ||
					(this.field.battlefieldState.transformation === 1 && ['burningjealousy', 'firepledge', 'flameburst', 'heatwave', 'incinerate', 'mindblown', 'ragingfury', 'searingshot'].includes(move.id))) {
					this.chainModify(1.3);
				}
			},
			onEffectiveness(typeMod, target, type, move) {
				if (move.fieldType) {
					this.hint('The ice warped the attack!')
					return typeMod + this.dex.getEffectiveness('Ice', type);
				} 
			},
			onModifyMove(move, pokemon, target) {
				if (['bitterblade', 'bittermalice', 'darkpulse', 'hydropump', 'muddywater', 'nightslash', 'surf', 'waterpulse'].includes(move.id)) move.fieldType = 'Ice';
				if (move.id === 'auroraveil') move.onTry = undefined;
				if (move.id === 'partingshot') move.onHit = function (target, source, move) {

					const boostTable = {atk: -1, spa: -1, spe: -1};
					const success = this.boost(boostTable, target, source);
					if (!success && !target.hasAbility('mirrorarmor')) {
						delete move.selfSwitch;
					}
				};
				if (['freezeshock', 'iceburn'].includes(move.id)) move.onTryMove = undefined;
				if (move.id === 'powertrip') move.basePowerCallback = (source, target, move) => 40 * (1 + source.positiveBoosts());
				if (move.id === 'darkvoid') move.accuracy = 100;
				if (move.id === 'dragonrage') move.damage = 140;
				if (move.id === 'rage') {
					move.basePower = 60;
					move.type = 'Dark';
					move.self = {boosts: {atk: 1}};
				}
				if (move.id === 'snarl') move.secondaries = [{chance: 100, boosts: {spa: -2}}];
				if (['oblivionwing', 'ruination'].includes(move.id)) move.status = toID('ptr');
				if (move.id === 'embargo') move.onHit = function (target, source, move) {
					target.addVolatile('trapped', source, move, 'trapper');
				};
			},
			onChargeMove(pokemon, target, move) {
				if (['phantomforce', 'shadowforce'].includes(move.id)) return false;
			},
			onModifyPriority(priority, pokemon, target, move) {
				if (move.id === 'quash') return priority + 1;
			},
			onTryBoost(boost, target, source, effect) {
				if (boost.atk && ['chillingneigh', 'asoneglastrier'].includes(effect?.id)) boost.atk *= 2;
			},
			onTryMove(source, target, move) {
				if (['electricterrain', 'grassyterrain', 'gravity', 'magicroom', 'mistyterrain', 'psychicterrain', 'trickroom', 'wonderroom'].includes(move.id)) {
					this.hint('The frozen dimensions remain unchanged.')
					this.add('-activate', target, 'field: Frozen Dimensional Field');
					return null
				}
				if (['courtchange', 'teatime'].includes(move.id)) return null
			},
			onAfterMove(source, target, move) {
				if (!source.moveThisTurnResult && move.id !== 'purify') return;
				if (['burningjealousy', 'firepledge', 'flameburst', 'heatwave', 'incinerate', 'mindblown', 'ragingfury', 'searingshot'].includes(move.id)) {
					this.field.battlefieldState.transformation += 1;
					if (this.field.battlefieldState.transformation === 1) this.hint('The corrupted ice is starting to thaw...');
				}
				if (['eruption', 'infernooverdrive', 'lavaplume'].includes(move.id) || this.field.battlefieldState.transformation >= 2) {
					this.field.setBattlefield('dimensionalfield')
					this.hint('The dimension thawed away!')
				}
				if (move.id === 'purify') {
					this.field.setBattlefield('icyfield');
					this.hint('The dimension was purified!')
				}
			},
			onModifyDef(def, pokemon) {
				if (pokemon.hasType('Ghost')) this.chainModify(1.5);
				if (pokemon.hasType('Ice')) this.chainModify(1.2);
				if (pokemon.hasType('Fire')) this.chainModify(0.8)
			},
			onModifySpD(spd, pokemon) {
				if (pokemon.hasType('Ghost')) this.chainModify(1.5);
				if (pokemon.hasType('Ice')) this.chainModify(1.2);
				if (pokemon.hasType('Fire')) this.chainModify(0.8)
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility(['angerpoint', 'justified'])) this.boost({atk: 1})
				if (pokemon.hasAbility('berserk')) this.boost({spa: 1})
				if (pokemon.hasAbility('rattled')) this.boost({spe: 1})
				if (pokemon.hasAbility('pressure')) {
					let activated = false;
					for (const target of pokemon.adjacentFoes()) {
						if (!activated) {
							this.add('-ability', pokemon, 'Pressure', 'boost');
							activated = true;
						}
						if (target.volatiles['substitute']) {
							this.add('-immune', target);
						} else {
							this.boost({def: -1, spd: -1}, target, pokemon, null, true);
						}
					}
				}
				if (pokemon.hasAbility('unnerve')) {
					let activated = false;
					for (const target of pokemon.adjacentFoes()) {
						if (!activated) {
							this.add('-ability', pokemon, 'Unnerve', 'boost');
							activated = true;
						}
						if (target.volatiles['substitute']) {
							this.add('-immune', target);
						} else {
							this.boost({spe: -1}, target, pokemon, null, true);
						}
					}
				}
			},
			onFieldStart() {
				this.field.battlefieldState.transformation = 0;
				const field = this.field;
				if (field.isWeather('snowscape')) {
					const duration = field.weatherState.duration;
					field.setWeather('hail', field.weatherState.source);
					field.weatherState.duration = duration;
				}
				for (const state of [field.terrainState, ...['gravity', 'magicroom', 'trickroom', 'wonderroom'].map(id => field.pseudoWeather[id])]) {
					if (state?.duration) {
						state.frozenDuration = state.duration;
						delete state.duration;
					}
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				for (const state of [this.field.terrainState, ...Object.values(this.field.pseudoWeather)]) {
					if (state.frozenDuration) {
						state.duration = state.frozenDuration;
						delete state.frozenDuration;
					}
				}
				this.add('-fieldend', 'move: Frozen Dimensional Field');
			},
		},
		target: "all",
		type: "Ice",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	skyfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Sky Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'skyfield',
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({def: 1, spd: 1})
				},
			},
			fieldConditions: {
				spikes: {
					onSwitchIn(pokemon) {
						pokemon.side.removeSideCondition('spikes');
					},
				},
				toxicspikes: {
					onSwitchIn(pokemon) {
						pokemon.side.removeSideCondition('toxicspikes');
					},
				},
				stickyweb: {
					onSwitchIn(pokemon) {
						pokemon.side.removeSideCondition('stickyweb');
					},
				},
				tailwind: {
					durationCallback(target, source, effect) {
						this.field.setWeather('deltastream');
						return 8;
					},
					onSideEnd(side) {
						if (this.field.isWeather('deltastream')) this.field.clearWeather();
						this.add('-sideend', side, 'move: Tailwind');
					},
				},
				hail: {
					durationCallback(source, effect) {
						return 8;
					},
				},
				snowscape: {
					durationCallback(source, target, effect) {
						return 8;
					},
				},
				raindance: {
					durationCallback(source, effect) {
						return 8;
					},
				},
				sunnyday: {
					durationCallback(source, effect) {
						return 8;
					},
				},
				sandstorm: {
					durationCallback(source, effect) {
						return 8;
					},
				},
			},
			fieldAbilities: {
				aerilate: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.typeChangerBoosted === this.effect) return this.chainModify(1.5);
					},
				},
				galewings: {
					onModifyPriority(priority, pokemon, target, move) {
						if (move.type === 'Flying') return priority + 1;
					},
				},
			},
			fieldType: 'Flying',
			naturePower: 'Sky Attack',
			secretPower: {chance: 30, volatileStatus: 'confusion'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.type === 'Flying') {
					this.chainModify(1.5)
					this.hint('The open air strengthened the attack!')
				}
				if (source.hasAbility('longreach')) this.chainModify(1.5)
				if (['dive', 'twister', 'aeroblast', 'bleakwindstorm', 'dragonascent', 'dragondarts',
					'esperwing', 'fairywind', 'flyingpress', 'gravapple', 'icywind', 'ominouswind',
					'razorwind', 'silverwind', 'skyuppercut', 'steelwing', 'thunder', 'thunderbolt', 'thundershock'].includes(move.id)) {
					this.chainModify(1.5)
					this.hint('The open skies strengthened the attack!')
				}
				if (['sandsearstorm', 'springtidestorm', 'wildboltstorm'].includes(move.id)) {
					this.chainModify(1.3)
					this.hint('The open skies strengthened the attack!')
				}
				if (['gravapple', 'gravity', 'ingrain', 'smackdown', 'thousandarrows'].includes(move.id)) {
					this.chainModify(1.3)
				}
			},
			onNegateImmunity(pokemon, type) {
				if (type === 'Ground' && (this.activeMove?.id === 'bonemerang' || this.activePokemon?.hasAbility('longreach'))) return false;
			},
			onEffectiveness(typeMod, target, type, move) {
				if (type === 'Flying' && (move.id === 'bonemerang' || this.activePokemon?.hasAbility('longreach'))) return 1;
				if (move.fieldType) return typeMod + this.dex.getEffectiveness(move.fieldType, type);
			},
			onModifyMove(move, pokemon, target) {
				if (['dive', 'twister'].includes(move.id)) move.fieldType = 'Flying';
				if (move.id === 'flyingpress') move.onEffectiveness = function (typeMod, target, type) {
					return typeMod + Math.max(0, this.dex.getEffectiveness('Flying', type));
				};
				if (move.id === 'bounce') {
					move.flags.charge = undefined;
					move.condition = {}
					move.onTryMove = undefined // if this works, should do for other charge moves like dive and shi
				}
				if (move.id === 'fly') {
					move.flags.charge = undefined;
					move.condition = {}
					move.onTryMove = undefined 
				}
				if (move.id === 'razorwind') {
					move.flags.charge = undefined;
					move.onTryMove = undefined 
				}
				if (move.id === 'skyattack') {
					move.flags.charge = undefined;
					move.onTryMove = undefined 
				}
				if (['hurricane', 'thunder'].includes(move.id)) move.accuracy = true;
				if (move.id === 'mirrormove') move.secondaries = [{chance: 100, self: {boosts: {atk: 1, spa: 1, spe: 1}}}];
			},
			onAfterMove(source, target, move) {
				if (source.moveThisTurnResult === false) return;
				if (['gravapple', 'gravity', 'ingrain', 'smackdown', 'thousandarrows'].includes(move.id)) {
					this.field.setBattlefield('mountainfield')
					this.hint('The battle has been brought down to the mountains!')
				}
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility('bigpecks')){
					this.boost({def: 1})
					this.hint(`${pokemon.name}'s Big Pecks raised its defense in the skies!`)
				} 
				if (pokemon.hasAbility('cloudnine')){
					this.field.clearWeather()
					this.hint(`${pokemon.name}'s Cloud Nine removed all weather effects!`)
				} 
				if (pokemon.hasAbility(['eelevate', 'levitate', 'lunaridol', 'solaridol'])){
					this.boost({spe: 1})
					this.hint(`${pokemon.name}'s ${pokemon.ability} made it go faster in the open skies!`)
				} 
			},
			onSetStatus(status, target, source, effect) {
				if (status.id !== 'slp' || !target.hasAbility('earlybird')) return;
				if ((effect as Move)?.status) {
					this.add('-immune', target, '[from] field: Sky Field');
				}
				return false;
			},
			onTryMove(source, target, move) {
				if (['spikes', 'toxicspikes', 'bulldoze', 'dig', 'earthquake', 'magnitude', 'rototiller', 'stickyweb'].includes(move.id)) {
					this.hint('But there is no solid ground!')
					this.add('-activate', source, 'field: Sky Field');
					return null
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Sky Field');
			},
		},
		target: "all",
		type: "Flying",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	infernalfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Infernal Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'infernalfield',
		condition: {
			seed: {
				item: 'elementalseed',
				onUseItem(item, pokemon) {
					this.boost({atk: 1, spa: 1})
					pokemon.addVolatile('trapped', pokemon, item, 'trapper');
				},
			},
			fieldItems: {
				souldew: {
					onEffectiveness(typeMod, target, type, move) {
						if (!target || !['Latios', 'Latias'].includes(target.species.baseSpecies)) return;
						if (['Dark', 'Ghost'].includes(move.type)) return type === target.getTypes()[0] ? -1 : 0;
					},
					onBasePower(basePower, source, target, move) {
						if (!['Latios', 'Latias'].includes(source.species.baseSpecies)) return;
						if (['Dragon', 'Psychic'].includes(move.type)) return this.chainModify([4915, 4096]);
						if (move.type === 'Dark') return this.chainModify(1.5);
					},
				},
				druddigoncrest: {
					onTryHit(target, source, move) {
						if (target.species.id !== 'druddigon' || source.hasAbility('wildfire')) return;
						if (target !== source && move.type === 'Fire' && move.category !== 'Status') {
							if (!this.heal(target.baseMaxhp / 4)) {
								this.add('-immune', target, '[from] item: Druddigon Crest');
							}
							return null;
						}
					},
				},
			},
			fieldConditions: {
				stealthrock: {
					onSwitchIn(pokemon) {
						if (pokemon.hasItem('heavydutyboots')) return;
						const effectiveness = this.dex.getEffectiveness('Fire', pokemon);
						this.damage(pokemon.maxhp * (2 ** effectiveness) / 8, pokemon);
						return;
					},
				},
				nightmare: {
					onStart(pokemon) {
						this.add('-start', pokemon, 'Nightmare');
					},
				},
			},
			fieldAbilities: {
				firemane: {
					onModifyAtk(stat, attacker, defender, move) {
						if (move.type === 'Fire') return this.chainModify(2);
					},
					onModifySpA(stat, attacker, defender, move) {
						if (move.type === 'Fire') return this.chainModify(2);
					},
				},
				pastelveil: {
					onAnyModifyDamage: null,
					onStart: null,
					onUpdate: null,
					onAnySwitchIn: null,
					onSetStatus: null,
					onAllySetStatus: null,
				},
				blaze: {
					onModifyAtk(atk, attacker, defender, move) {
						if (move.type === 'Fire') {
							this.debug('Blaze boost');
							return this.chainModify(1.5);
						}
					},
					onModifySpA(atk, attacker, defender, move) {
						if (move.type === 'Fire') {
							this.debug('Blaze boost');
							return this.chainModify(1.5);
						}
					},
				},
				iceface: {
					onSwitchIn(pokemon) {
						this.add('-activate', pokemon, 'ability: Ice Face');
						this.effectState.busted = true;
					},
				},
				flareboost: {
					onBasePower(basePower, attacker, defender, move) {
						if (move.category === 'Special') return this.chainModify(1.5);
					},
				},
				flashfire: {
					onTryHit(target, source, move) {
						if (source.hasAbility('wildfire')) return;
						if (target !== source && move.type === 'Fire') {
							move.accuracy = true;
							if (!target.addVolatile('flashfire')) {
								this.add('-immune', target, '[from] ability: Flash Fire');
							}
							return null;
						}
					},
					onUpdate(pokemon) {
						if (!pokemon.volatiles['flashfire']) pokemon.addVolatile('flashfire');
					},
				},
				wellbakedbody: {
					onTryHit(target, source, move) {
						if (source.hasAbility('wildfire')) return;
						const onTryHit = BaseAbilities.wellbakedbody.onTryHit;
						if (typeof onTryHit === 'function') return onTryHit.call(this, target, source, move);
					},
				},
				baddreams: {
					onResidual(pokemon) {
						if (!pokemon.hp) return;
						for (const target of pokemon.foes()) {
							if (target.status === 'slp' || target.hasAbility('comatose')) {
								const damageMod = 2
								this.damage(target.baseMaxhp * damageMod / 8, target, pokemon);
							}
						}
					},
					onFoeTrapPokemon(pokemon) {
						if (!pokemon.hasAbility('baddreams') && pokemon.isAdjacent(this.effectState.target)) {
							pokemon.tryTrap(true);
							this.hint(`${pokemon.name}'s terrible dreams prevent it from being switched out!`)
						}
					},
					onFoeMaybeTrapPokemon(pokemon, source) {
						if (!source) source = this.effectState.target;
						if (!source || !pokemon.isAdjacent(source)) return;
						if (!pokemon.hasAbility('baddreams')) {
							pokemon.maybeTrapped = true;
						}
					},
				},
				perishbody: {
					onDamagingHit(damage, target, source, move) {
						if (!this.checkMoveMakesContact(move, source, target)) return;
						source.addVolatile('trapped', source, move, 'trapper');
						target.addVolatile('infernalperish');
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
				coalfurnace: {
					onResidual(pokemon) {
						pokemon.addVolatile('coalfurnace');
						this.boost({spe: 1}, pokemon);
					},
				},
				souleater: {
					onTryHit(target, source, move) {
						if (source !== target && (move.type === 'Ghost' || (move.type === 'Dark'))) {
							if (!this.heal(target.baseMaxhp / 4, target)) this.add('-immune', target, '[from] ability: Soul Eater');
							return null;
						}
					},
					onResidual(pokemon) {
						this.heal(pokemon.baseMaxhp / 16);
					},
				},
				wildfire: {
					onModifyDamage(damage, source, target) {
						return this.chainModify(1.5);
					},
					onResidual(pokemon) {
						for (const foe of pokemon.foes()) {
							if (foe.hasType('Fire')) continue;
							this.damage(foe.baseMaxhp / 6, foe, pokemon);
						}
					},
				},
			},
			amuletBlocksCrit: true,
			fieldType: 'Fire',
			naturePower: 'Punishment',
			secretPower: {chance: 30, status: 'brn'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.id === 'earthpower') this.chainModify(1.5);
				if (['Dark', 'Fire'].includes(move.type)) this.chainModify(1.5);
				if (['blastburn', 'infernalparade', 'inferno', 'infernooverdrive', 'precipiceblades', 'ragingfury'].includes(move.id)) {
					this.chainModify(1.5)
					this.hint('The infernal flames strengthened the attack!')
				}
				if (move.type === 'Water' || (move.type === 'Fairy' && move.category === 'Special')) {
					this.chainModify(0.5)
					this.hint('The hellfire burnt out the attack!')
				}
				if (['punishment', 'smog', 'dreameater'].includes(move.id)) {
					this.chainModify(2)
					this.hint('Hellish suffering!')
				}
				if (['glaciate', 'judgment', 'originpulse', 'purify'].includes(move.id)) {
					this.chainModify(1.3)
				}
			},
			onModifyMove(move, pokemon, target) {
				if (['Ground', 'Rock', 'Steel'].includes(move.type)) move.fieldType = 'Fire';
				if (['aurasphere', 'frustration', 'spiritbreak'].includes(move.id)) move.fieldType = 'Dark';
				if (move.id === 'infernalparade') move.secondaries = [{chance: 100, status: 'brn'}];
				if (['hex', 'irritation', 'ravage'].includes(move.id)) move.basePowerCallback = (pokemon, target, move) => move.basePower * 2;
				if (['darkvoid', 'inferno', 'willowisp'].includes(move.id)) move.accuracy = true;
				if (move.id === 'nastyplot') move.boosts = {spa: 3};
			},
			onEffectiveness(typeMod, target, type, move) {
				if (type === 'Ghost' && move.type === 'Fire') return 1;
				if (move.fieldType === 'Fire' && type === 'Ghost') return typeMod + 1;
				if (move.fieldType) return typeMod + this.dex.getEffectiveness(move.fieldType, type);
			},
			onTryHit(target, source, move) {
				if (target !== source && (move.type === 'Fire' || move.fieldType === 'Fire') && target.hasAbility('magmaarmor') &&
					!this.suppressingAbility(target) && !source.hasAbility('wildfire')) {
					this.add('-immune', target, '[from] ability: Magma Armor');
					return null;
				}
			},
			onAfterMove(source, target, move) {
				if (source.moveThisTurnResult === false) return;
				if (move.id === 'glaciate') {
					this.field.setBattlefield('dimensionalfield')
					this.hint('The hellish landscape was douesed of its fire!')
				}
				if (['judgment', 'originpulse', 'purify'].includes(move.id)) {
					this.field.setBattlefield('volcanictopfield')
					this.hint('The hellish landscape was purified!')
				}
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility(['desolateland', 'flamebody', 'magmaarmor'])) this.boost({def: 1, spd: 1});
			},
			onResidualOrder: 5,
			onResidual(pokemon) {
				if (!pokemon.hasType('Fire') && pokemon.isGrounded() && !pokemon.volatiles['dig'] && !pokemon.volatiles['dive'] &&
					!pokemon.volatiles['aquaring'] && !pokemon.hasAbility(['flamebody', 'flareboost', 'flashfire', 'heatproof', 'magicguard', 'magmaarmor', 'waterbubble', 'waterveil'])) {
					if (pokemon.hasAbility('wellbakedbody')) {
						this.boost({def: 1}, pokemon);
					} else {
						let mult = 2 ** this.dex.getEffectiveness('Fire', pokemon);
						if (pokemon.hasAbility(['fluffy', 'grasspelt', 'icebody', 'leafguard'])) mult *= 2;
						if (pokemon.volatiles['tarshot']) mult *= 2;
						this.damage(pokemon.baseMaxhp * mult / 8, pokemon);
						if (pokemon.hp && pokemon.hasAbility('thermalexchange')) this.boost({atk: 1}, pokemon);
					}
				}
				if (pokemon.lastMoveUsed?.id === 'burnup' && pokemon.hasType('???')) {
					pokemon.setType(pokemon.getTypes(true).map(type => type === '???' ? 'Fire' : type));
					this.add('-start', pokemon, 'typechange', pokemon.getTypes().join('/'), '[from] field: Infernal Field');
				}
				if (pokemon.hasAbility('steamengine')) this.boost({spe: 1});
				if (pokemon.volatiles['torment']) this.damage(pokemon.baseMaxhp / 8)
			},
			onSetWeather(target, source, weather) {
				if (['hail', 'snowscape', 'raindance'].includes(weather.id)) return false;
			},
			onFieldStart() {
				if (this.field.isWeather(['hail', 'snowscape'])) {
					this.hint('The hail melted away!')
					this.field.clearWeather()
				}
				if (this.field.isWeather('raindance')) {
					this.hint('The rain evaporated away!')
					this.field.clearWeather()
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Infernal Field');
			},
		},
		target: "all",
		type: "Fire",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	darkcrystalcavernfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Dark Crystal Cavern Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'darkcrystalcavernfield',
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					this.boost({spd: 1});
					this.actions.useMove('magiccoat', pokemon, {target: pokemon});
				},
			},
			fieldAbilities: {
				prismarmor: {
					onModifyDef() {
						return this.chainModify(1.33);
					},
					onModifySpD() {
						return this.chainModify(1.33);
					},
				},
				shadowshield: {
					onSourceModifyDamage(damage, source, target, move) {
						if (target.hp >= target.maxhp) this.chainModify(0.5);
						if (target.getMoveHitData(move).typeMod > 0) this.chainModify(0.75);
					},
				},
			},
			fieldType: 'Dark',
			naturePower: 'Dark Pulse',
			secretPower: {chance: 30, boosts: {accuracy: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.id === 'tectonicrage' || (['bulldoze', 'earthquake', 'fissure', 'magnitude'].includes(move.id) && this.field.battlefieldState.transformation === 1)) {
					this.chainModify(1.3);
				}
				if (['terastarstorm', 'aurorabeam', 'dazzlinggleam', 'diamondstorm', 'doomdesire', 'flashcannon', 'luminacrash', 'lusterpurge', 'mirrorbeam', 'mirrorshot', 'moongeistbeam', 'photongeyser', 'powergem', 'signalbeam', 'technoblast'].includes(move.id)) this.chainModify(1.5);
				if (move.id === 'prismaticlaser') {
					this.chainModify(2)
					this.hint('The crystal split the attack!')
				}
				if (move.id === 'blackholeeclipse') {
					this.chainModify(1.5)
					this.hint('The consuming darkness fed the attack!')
				}
				if (['darkpulse', 'nightdaze', 'nightslash'].includes(move.id)) {
					this.chainModify(1.5)
					this.hint('The darkness began to gather...!')
				}
				if (['menacingmoonrazemaelstrom', 'shadowball', 'shadowbone', 'shadowclaw', 'shadowforce', 'shadowpunch', 'shadowsneak'].includes(move.id)) {
					this.chainModify(1.5)
					this.hint('The darkness strengthened the attack!')
				}
				if (move.id === 'lightthatburnsthesky') {
					this.chainModify(0.5)
					this.hint(`${source.name} couldn't consume much light...`)
				}
			},
			onTryMove(pokemon, target, move) {
				if (['solarblade', 'solarbeam'].includes(move.id)) {
					this.add('-fail', pokemon, `move: ${move.name}`);
					this.attrLastMove('[still]');
					return null;
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'terastarstorm') move.fieldType = 'Dark';
				if (move.id === 'synthesis') move.onHit = function (pokemon) {
					let factor = 0.5;
					switch (pokemon.effectiveWeather()) {
					case 'sunnyday':
					case 'desolateland':
						factor = 0.667;
						break;
					case 'raindance':
					case 'primordialsea':
					case 'sandstorm':
					case 'hail':
					case 'snowscape':
						factor = 0.25;
						break;
					}
					factor = 0.25;
					const success = !!this.heal(this.modify(pokemon.maxhp, factor));
					if (!success) {
						this.add('-fail', pokemon, 'heal');
						return this.NOT_FAIL;
					}
					return success;
				};
				if (move.id === 'auroraveil') move.onTry = undefined;
				if (move.id === 'moonlight') move.onHit = function (pokemon) {
					let factor = 0.5;
					switch (pokemon.effectiveWeather()) {
					case 'sunnyday':
					case 'desolateland':
						factor = 0.667;
						break;
					case 'raindance':
					case 'primordialsea':
					case 'sandstorm':
					case 'hail':
					case 'snowscape':
						factor = 0.25;
						break;
					}
					factor = 0.75;
					const success = !!this.heal(this.modify(pokemon.maxhp, factor));
					if (!success) {
						this.add('-fail', pokemon, 'heal');
						return this.NOT_FAIL;
					}
					return success;
				};
				if (move.id === 'morningsun') move.onHit = function (pokemon) {
					let factor = 0.5;
					switch (pokemon.effectiveWeather()) {
					case 'sunnyday':
					case 'desolateland':
						factor = 0.667;
						break;
					case 'raindance':
					case 'primordialsea':
					case 'sandstorm':
					case 'hail':
					case 'snowscape':
						factor = 0.25;
						break;
					}
					factor = 0.75;
					const success = !!this.heal(this.modify(pokemon.maxhp, factor));
					if (!success) {
						this.add('-fail', pokemon, 'heal');
						return this.NOT_FAIL;
					}
					return success;
				};
				if (move.id === 'darkvoid') move.accuracy = 100;
				if (move.id === 'flash') move.boosts = {accuracy: -2};
			},
			onModifyDefPriority: 10,
			onModifyDef(def, pokemon) {
				if (pokemon.hasType(['Dark', 'Ghost'])) return this.chainModify(1.5);
			},
			onModifySpDPriority: 10,
			onModifySpD(spd, pokemon) {
				if (pokemon.hasType(['Dark', 'Ghost'])) return this.chainModify(1.5);
			},
			onFieldStart() {
				this.field.battlefieldState.transformation = 0;
			},
			onAfterMove(source, target, move) {
				if (!source.moveThisTurnResult) return;
				if (['bulldoze', 'earthquake', 'fissure', 'magnitude'].includes(move.id)) this.field.battlefieldState.transformation += 1;
				if (move.id === 'tectonicrage' || this.field.battlefieldState.transformation >= 2) {
					this.hint('The dark crystals were shattered!');
					this.field.setBattlefield('cavefield', source);
				}
			},
			onResidualOrder: 5,
			onResidual(pokemon) {
				if (this.field.isWeather(['sunnyday', 'desolateland'])) {
					this.hint('The sun lit up the crystal cavern!')
					if (this.field.setBattlefield('crystalcavernfield', pokemon)) {
						this.field.battlefieldState.previous = {id: this.effect.id, state: this.effectState, turn: this.turn};
						this.field.battlefieldState.duration = this.field.weatherState.duration;
					}
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Dark Crystal Cavern Field');
			},
		},
		target: "all",
		type: "Dark",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	rainbowfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Rainbow Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'rainbowfield',
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					this.boost({spa: 1});
					this.actions.useMove('wish', pokemon, {target: pokemon});
				},
			},
			fieldConditions: {
				wish: {
					onStart(pokemon, source) {
						this.effectState.hp = source.maxhp * 3 / 4;
						this.effectState.startingTurn = this.getOverflowedTurnCount();
						if (this.effectState.startingTurn === 255) {
							this.hint(`In Gen 8+, Wish will never resolve when used on the ${this.turn}th turn.`);
						}
					},
				},
			},
			fieldMoves: {
				solarbeam: {
					onTryMove(attacker, defender, move) {
						if (attacker.removeVolatile(move.id)) {
							return;
						}
						this.add('-prepare', attacker, move.name);
						this.attrLastMove('[still]');
						this.addMove('-anim', attacker, move.name, defender);
						return;
					},
				},
				solarblade: {
					onTryMove(attacker, defender, move) {
						if (attacker.removeVolatile(move.id)) {
							return;
						}
						this.add('-prepare', attacker, move.name);
						this.attrLastMove('[still]');
						this.addMove('-anim', attacker, move.name, defender);
						return;
					},
				},
			},
			fieldAbilities: {
				prismarmor: {
					onModifyDef() {
						return this.chainModify(1.33);
					},
					onModifySpD() {
						return this.chainModify(1.33);
					},
				},
				marvelscale: {
					onModifyDef(def, pokemon) {
						return this.chainModify(1.5);
					},
				},
				pastelveil: {
					onAnyModifyDamage(damage, source, target, move) {
						if ((target === this.effectState.target || target.isAlly(this.effectState.target)) && move.type === 'Poison') {
							this.debug('Pastel Veil weaken');
							return this.chainModify(0.5);
						}
					},
				},
				soulheart: {
					onAnyFaint() {
						this.boost({spa: 1, spd: 1}, this.effectState.target);
					},
				},
				baddreams: {
					onResidual(pokemon) {
						if (!pokemon.hp) return;
						return;
					},
				},
				wonderskin: {
					onModifyAccuracy(accuracy, target, source, move) {
						if (move.category === 'Status' && typeof accuracy === 'number') {
							return 0;
						}
					},
				},
			},
			pledges: ['firepledge', 'waterpledge'],
			weatherCombination: [['sunnyday', 'desolateland'], ['raindance', 'primordialsea']],
			fieldType: 'Dragon',
			naturePower: 'Aurora Beam',
			secretPower() {
				return {chance: 30, status: this.sample(['frz', 'brn', 'psn', 'par', 'slp'])};
			},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.id === 'luminacrash') this.chainModify(1.5);
				if (move.type === 'Normal' && move.category === 'Special') {
					this.hint('The rainbow energized the attack!')
					this.chainModify(1.5)
				}
				if (['aurorabeam', 'dazzlinggleam', 'dragonpulse', 'firepledge', 'fleurcannon', 'grasspledge',
					'heartstamp', 'hiddenpower', 'judgment', 'mirrorbeam', 'mistball', 'moonblast', 'mysticalfire',
					'oceanicoperetta', 'prismaticlaser', 'relicsong', 'sacredfire', 'secretpower', 'silverwind',
					'solarbeam', 'solarblade', 'sparklingaria', 'triattack', 'twinkletackle', 'waterpledge',
					'weatherball', 'zenheadbutt'].includes(move.id)) {
					this.hint('The attack was rainbow-charged!')
					this.chainModify(1.5)
				}
				if (['lightthatburnsthesky', 'sandsearstorm'].includes(move.id)) {
					this.chainModify(1.3)
				}
				if (['darkpulse', 'neverendingnightmare', 'nightdaze', 'shadowball'].includes(move.id)){
					this.hint('The rainbow softened the attack...')
					this.chainModify(0.5)
				}
			},
			onModifyMovePriority: -2,
			onModifyMove(move, pokemon) {
				if (move.id === 'weatherball' && !pokemon.effectiveWeather()) move.basePower *= 2;
				if (move.id === 'auroraveil') move.onTry = undefined;
				if (move.category === 'Special' && move.type === 'Normal') {
					move.fieldType = this.sample(this.dex.types.names().filter(type => !['Normal', 'Shadow', 'Stellar'].includes(type)));
					this.hint(move.fieldType + '!');
				}
				if (move.id === 'sonicboom') move.damage = 140;
				if (move.id === 'cosmicpower') move.boosts = {def: 2, spd: 2};
				if (move.id === 'lifedew') {
					delete move.heal;
					move.onHit = function (target, source) {
						return !!this.heal(target.baseMaxhp / (target === source ? 2 : 4), target, source);
					};
				}
				if (move.id === 'meditate') move.boosts = {atk: 3};

				if (move.secondaries) {
					this.debug('doubling secondary chance');
					for (const secondary of move.secondaries) {
						if (secondary.chance && !(secondary.volatileStatus === 'flinch' && pokemon.hasAbility('serenegrace'))) secondary.chance *= 2;
					}
				}
				if (move.self?.chance) move.self.chance *= 2;
			},
			onTryMove(pokemon, target, move) {
				if (move.id === 'nightmare') {
					this.add('-fail', pokemon, `move: ${move.name}`);
					this.attrLastMove('[still]');
					return null;
				}
			},
			onHit(target, source, move) {
				if (['lightthatburnsthesky', 'sandsearstorm'].includes(move.id)) {
					this.field.clearBattlefield()
					this.hint('The rainbow was consumed!')
				}
			},
			onModifyDefPriority: 10,
			onModifySpDPriority: 10,
			onResidualOrder: 5,
			onResidualSubOrder: 2,
			onResidual(pokemon) {
				if (pokemon.ability === 'cloudnine') { //basically moody code
					let stats: BoostID[] = [];
					const boost: SparseBoostsTable = {};
					let statPlus: BoostID;
					for (statPlus in pokemon.boosts) {
						if (pokemon.boosts[statPlus] < 6) {
							stats.push(statPlus);
						}
					}
					let randomStat: BoostID | undefined = stats.length ? this.sample(stats) : undefined;
					if (randomStat) boost[randomStat] = 1;
					this.boost(boost, pokemon, pokemon);
				}
				if (pokemon.status === 'slp') {
					this.hint(`${pokemon.name} recovered health in its peaceful sleep!`)
					this.heal(pokemon.baseMaxhp / 16, pokemon, pokemon);
				}
				if (this.field.isWeather(['hail', 'snowscape', 'sandstorm'])) {
					this.hint('The weather blocked out the rainbow!')
					this.field.clearBattlefield()
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Rainbow Field');
			},
		},
		target: "all",
		type: "Dragon",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	crystalcavernfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Crystal Cavern Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'crystalcavernfield',
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					this.boost({spa: 1});
					this.actions.useMove('magiccoat', pokemon, {target: pokemon});
				},
			},
			fieldType: 'Dragon',
			naturePower: 'Power Gem',
			secretPower() {
				if (!this.random(4)) return {chance: 30, volatileStatus: 'confusion'};
				return {chance: 30, status: this.sample(['brn', 'frz', 'slp'])};
			},
			camouflageType() {
				const state = this.field.battlefieldState;
				return state.crystalTypes[state.crystalIndex];
			},
			afterTypeChange() {
				const state = this.field.battlefieldState;
				state.crystalIndex = (state.crystalIndex + 1) % state.crystalTypes.length;
			},
			effectType: "Battlefield",
			fieldAbilities: {
				terashell: {
					onSourceModifyDamage(damage, source, target, move) {
						if (target.abilityState.resisted) return this.chainModify(0.5);
					},
				},
			},
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onFieldStart(target, source, sourceEffect) {
				this.field.battlefieldState.crystalTypes = ['Fire', 'Water', 'Grass', 'Psychic'];
				this.field.battlefieldState.crystalIndex = 0;
				this.field.battlefieldState.transformation = 0;
			},
			onUpdate(pokemon) {
				if (this.field.battlefieldState.previous?.id === 'darkcrystalcavernfield' && !this.field.isWeather(['sunnyday', 'desolateland'])) {
					this.field.clearBattlefield();
				}
			},
			onBasePower(basePower, source, target, move) {
				if (move.type === 'Rock') {
					this.hint('The crystals charged the attack!')
					this.chainModify(1.5)
				}
				if (move.type === 'Dragon') {
					this.hint('The crystal energy strengthened the attack!')
					this.chainModify(1.5)
				}
				if (['ancientpower', 'diamondstorm', 'judgment', 'lusterpurge', 'multiattack', 'powergem', 'prismaticlaser',
					'rockclimb', 'rocksmash', 'rocktomb', 'strength', 'terastarstorm'].includes(move.id)) {
					this.hint('The crystals strengthened the attack!')
					this.chainModify(1.5)
				}
				if (['aurorabeam', 'dazzlinggleam', 'doomdesire', 'flashcannon', 'luminacrash', 'menacingmoonrazemaelstrom',
					'mirrorbeam', 'mirrorshot', 'moongeistbeam', 'photongeyser', 'signalbeam', 'technoblast'].includes(move.id)) {
					this.hint('The crystals light strengthened the attack!')
					this.chainModify(1.3)
				}
				if ((['bulldoze', 'earthquake', 'fissure', 'magnitude'].includes(move.id) && this.field.battlefieldState.transformation === 1) || ['darkpulse', 'lightthatburnsthesky', 'nightdaze', 'tectonicrage'].includes(move.id)) {
					this.chainModify(1.3)
				}
			},
			onModifyMove(move) {
				if (move.type === 'Rock' || ['judgment', 'multiattack', 'prismaticlaser', 'rockclimb', 'strength', 'terablast', 'terastarstorm'].includes(move.id)) {
					const state = this.field.battlefieldState;
					move.fieldType = state.crystalTypes[state.crystalIndex];
				}
				if (move.id === 'auroraveil') move.onTry = undefined;
				if (move.id === 'rockpolish') move.boosts = {atk: 1, spa: 1, spe: 2};
			},
			onAfterMove(source, target, move) {
				if (move.category !== 'Status' && !(move.flags.charge && !source.moveThisTurnResult) &&
					(move.type === 'Rock' || ['judgment', 'multiattack', 'prismaticlaser', 'rockclimb', 'strength', 'terablast', 'terastarstorm'].includes(move.id))) {
					const state = this.field.battlefieldState;
					state.crystalIndex = (state.crystalIndex + 1) % state.crystalTypes.length;
				}
				if (!source.moveThisTurnResult) return;
				if (['darkpulse', 'darkvoid', 'lightthatburnsthesky', 'nightdaze'].includes(move.id)) {
					this.hint('The crystals light was warped by the darkness!')
					this.field.setBattlefield('darkcrystalcavernfield')
				}
				if (['bulldoze', 'earthquake', 'fissure', 'magnitude'].includes(move.id)) {
					this.hint('The crystals are starting to crack...')
					this.field.battlefieldState.transformation += 1;
				}
				if (move.id === 'tectonicrage' || this.field.battlefieldState.transformation >= 2) {
					this.hint('The crystals were broken up!');
					this.field.setBattlefield('cavefield', source);
				}
			},
			onModifyDefPriority: 10,
			onModifyDef(def, pokemon) {
				if (pokemon.hasAbility('prismarmor')) return this.chainModify(1.33)
			},
			onModifySpDPriority: 10,
			onModifySpD(spd, pokemon) {
				if (pokemon.hasAbility('prismarmor')) return this.chainModify(1.33)
			},
			onDamage(damage, target, source, effect) {
				if (effect.id !== 'stealthrock') return;
				const state = this.field.battlefieldState;
				const effectiveness = this.dex.getEffectiveness(state.crystalTypes[state.crystalIndex], target);
				state.crystalIndex = (state.crystalIndex + 1) % state.crystalTypes.length;
				return target.maxhp * (2 ** effectiveness) / 8;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Crystal Cavern Field');
			},
		},
		target: "all",
		type: "Rock",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	blessedfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Blessed Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'blessedfield',
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					this.boost({spa: 1});
					this.actions.useMove('magiccoat', pokemon, {target: pokemon});
				},
			},
			fieldConditions: {
				wish: {
					onStart(pokemon, source) {
						this.effectState.hp = source.maxhp * 3 / 4;
						this.effectState.startingTurn = this.getOverflowedTurnCount();
						if (this.effectState.startingTurn === 255) {
							this.hint(`In Gen 8+, Wish will never resolve when used on the ${this.turn}th turn.`);
						}
					},
				},
			},
			fieldAbilities: {
				purifyingsalt: {
					onModifyAtk() {
						return this.chainModify(1.5);
					},
					onModifySpA() {
						return this.chainModify(1.5);
					},
				},
				perishbody: {
					onDamagingHit: null,
				},
				cursedbody: {
					onDamagingHit: null,
				},
				justified: {
					onDamagingHit(damage, target, source, move) {
						if (move.type === 'Dark') {
							this.boost({atk: 2});
						}
					},
				},
				powerspot: {
					onAllyBasePower(basePower, attacker, defender, move) {
						if (attacker !== this.effectState.target) {
							this.debug('Power Spot boost');
							return this.chainModify(1.5);
						}
					},
				},
			},
			fieldType: 'Normal',
			naturePower: 'Judgment',
			secretPower: {chance: 30, boosts: {spa: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onType(types, pokemon) {
				if (pokemon.species.baseSpecies === 'Silvally' && pokemon.hasAbility(['rkssystem', 'silvallycrest'])) return ['Dark'];
			},
			onBasePower(basePower, source, target, move) {
				if (['Normal', 'Fairy'].includes(move.type) && move.category === 'Special') {
					this.hint('The holy energy resonated with the attack!')
					this.chainModify(1.5)
				}
				if (['Dragon', 'Psychic'].includes(move.type)) {
					this.hint('The legendary energy resonated with the attack!')
					this.chainModify(1.2)
				}
				if ((move.type === 'Dark' && move.category === 'Special') || move.type === 'Ghost') {
					this.hint('The attack was cleansed...')
					this.chainModify(0.5)
				}
				if (move.id === 'extremespeed') {
					this.hint('Godspeed!')
					this.chainModify(1.5)
				}
				if (['judgment', 'sacredfire'].includes(move.id)) {
					this.hint('Legendary power accelerated the attack!')
					this.chainModify(1.5)
				}
				if (['mysticalfire', 'mysticalpower', 'magicalleaf', 'ancientpower', 'sacredsword', 'return'].includes(move.id)) {
					this.hint('The holy energy resonated with the attack!')
					this.chainModify(1.5)
				}
				if (['aeroblast', 'astralbarrage', 'behemothbash', 'behemothblade', 'bleakwindstorm', 'collisioncourse',
					'crushgrip', 'diamondstorm', 'doomdesire', 'doubleironbash', 'dragonascent', 'dragonenergy', 'electrodrift',
					'fleurcannon', 'freezingglare', 'genesissupernova', 'glaciallance', 'hyperspacehole', 'ivycudgel',
					'landswrath', 'lusterpurge', 'menacingmoonrazemaelstrom', 'mistball', 'moongeistbeam', 'multipulse',
					'oblivionwing', 'originpulse', 'precipiceblades', 'prismaticlaser', 'psychoboost', 'psystrike', 'relicsong',
					'roaroftime', 'sandsearstorm', 'searingsunrazesmash', 'secretsword', 'spacialrend', 'springtidestorm',
					'sunsteelstrike', 'terastarstorm', 'thundercage', 'thunderouskick', 'vcreate', 'wildboltstorm'].includes(move.id)) {
					this.hint('Legendary power accelerated the attack!')
					this.chainModify(1.3)
				}
				if (['bitterblade', 'eeriespell'].includes(move.id)) this.chainModify(0.5);
				if (['curse', 'ominouswind', 'phantomforce', 'shadowforce', 'spectralscream', 'trickortreat'].includes(move.id)) {
					this.hint('Evil spirits gathered!')
					this.chainModify(1.3)
				}
				if (move.id === 'lightthatburnsthesky') {
					this.hint('The holy light was consumed!')
					this.chainModify(1.3)
				}
			},
			onEffectiveness(typeMod, target, type, move) {
				if (move.type === 'Normal' && ['Ghost', 'Dark'].includes(type)) return 1;
				if (move.id === 'spiritbreak' && type === 'Ghost') return 1;
			},
			onTryHit(target, source, move) {
				if (target !== source && target.isAlly(source) && move.category !== 'Status') {
					this.add('-activate', target, 'field: Blessed Field');
					return null;
				}
			},
			onAfterMove(source, target, move) {
				if (!source.moveThisTurnResult) return;
				if (['curse', 'ominouswind', 'phantomforce', 'shadowforce', 'spectralscream', 'trickortreat'].includes(move.id)) {
					this.field.setBattlefield('hauntedfield')
				}
				if (move.id === 'lightthatburnsthesky') this.field.clearBattlefield()
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'multiattack' && pokemon.species.baseSpecies === 'Silvally' && !pokemon.getItem().onMemory) move.type = 'Dark';
				if (move.id === 'takeheart') move.onHit = function (pokemon) {
					const boosted = !!this.boost({spa: 2, spd: 2});
					return pokemon.cureStatus() || boosted;
				};
				if (['junglehealing', 'lunarblessing'].includes(move.id)) move.onHit = function (target) {
					const healed = this.heal(Math.round(target.maxhp * 0.33), target);
					return target.cureStatus() || !!healed;
				};
				if (move.type === 'Normal') move.ignoreImmunity = true;
				if (move.id === 'naturesmadness') move.damageCallback = function (pokemon, target) {
					return this.clampIntRange(Math.floor(target.getUndynamaxedHP() * 0.66), 1);
				};
				if (move.id === 'cauterize') move.onTryHit = function (target, source, move) {
					if (source.isAlly(target)) {
						return false;
					}
				};
				if (move.id === 'cosmicpower') move.boosts = {def: 2, spd: 2};
				if (move.id === 'lifedew') move.heal = [1,2];
				if (move.id === 'miracleeye') move.self = {boosts: {spa: 2}};
			},
			onResidual(pokemon) {
				pokemon.removeVolatile('curse');
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Blessed Field');
			},
		},
		target: "all",
		type: "Fairy",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	fairytalefield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Fairy Tale Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'fairytalefield',
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					pokemon.addVolatile('kingsshield');
				},
			},
			fieldConditions: {
				healingwish: {
					onSwap(target, source) {
						BaseMoves.healingwish.condition!.onSwap!.call(this, target, source);
						if (target.fainted) return;
						const boosts = {atk: 1, spa: 1};
						this.boost(boosts, target);
						target.side.removeSlotCondition(target, 'healingwish');
					},
				},
				wish: {
					onStart(pokemon, source) {
						this.effectState.hp = source.maxhp * 3 / 4;
						this.effectState.startingTurn = this.getOverflowedTurnCount();
						if (this.effectState.startingTurn === 255) {
							this.hint(`In Gen 8+, Wish will never resolve when used on the ${this.turn}th turn.`);
						}
					},
				},
			},
			fieldAbilities: {
				marvelscale: {
					onModifyDef(def, pokemon) {
						return this.chainModify(1.5);
					},
				},
				soulheart: {
					onAnyFaint() {
						this.boost({spa: 1, spd: 1}, this.effectState.target);
					},
				},
				stancechange: {
					onModifyMove(move, attacker, defender) {
						if (attacker.species.baseSpecies !== 'Aegislash' || attacker.transformed) return;
						if (move.category === 'Status' && move.id !== 'kingsshield') return;
						const targetForme = (move.id === 'kingsshield' ? 'Aegislash' : 'Aegislash-Blade');
						if (attacker.species.name !== targetForme) {
							if (targetForme === 'Aegislash') {
								this.boost({def: 1, atk: -1})
							}
							if (targetForme === 'Aegislash-Blade') {
								this.boost({atk: 1, def: -1})
							}
							attacker.formeChange(targetForme);
						}
					},
				},
				steelyspirit: {
					onAllyBasePower(basePower, attacker, defender, move) {
						if (move.type === 'Steel') {
							this.debug('Steely Spirit boost');
							return this.chainModify(2);
						}
					},
				},
				swornduty: {
					onStart(pokemon) {
						for (const ally of pokemon.adjacentAllies()) this.heal(ally.baseMaxhp / 3, ally, pokemon);
					},
				},
			},
			statusShields: ['kingsshield'],
			fieldType: 'Fairy',
			naturePower: 'Secret Sword',
			secretPower: {chance: 30, status: 'slp'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (['armorcannon', 'eeriespell', 'magicalleaf'].includes(move.id)) this.chainModify(1.5);
				if (source.hasAbility('queenlymajesty')) this.chainModify(1.5);
				if (move.type === 'Dragon' && !move.flags.slicing) {
					this.hint("The foul beast's attack gained strength!")
					this.chainModify(2)
				}
				if (move.type === 'Steel') {
					this.hint('For justice!')
					this.chainModify(1.5)
				}
				if (move.type === 'Fairy') {
					this.hint('For ever after!')
					this.chainModify(1.5)
				}
				if (move.id === 'drainingkiss') {
					this.hint('True love never hurt so badly!')
					this.chainModify(2)
				}
				if (move.id === 'mistball') {
					this.hint('The magical energy strengthened the attack!')
					this.chainModify(2)
				}
				if (move.flags.slicing && !['Steel', 'Fairy'].includes(move.type)) {
					this.hint('The blade cuts true!')
					this.chainModify(1.5)
				}
				if (['ancientpower', 'behemothbash', 'fleurcannon', 'smartstrike', 'menacingmoonrazemaelstrom', 'moongeistbeam', 'mysticalfire', 'oceanicoperetta', 'relicsong', 'sparklingaria'].includes(move.id)) {
					this.hint('The magical energy strengthened the attack!')
					this.chainModify(1.5)
				}
			},
			onEffectiveness(typeMod, target, type, move) {
				if (move.type === 'Steel' && type === 'Dragon') return 1;
				if (move.fieldType) return typeMod + this.dex.getEffectiveness(move.fieldType, type);
			},
			onModifyMove(move, pokemon, target) {
				if (move.type === 'Fire') move.fieldType = 'Dragon';
				if (move.id === 'floralhealing') move.onHit = function (target, source) {
					let success = false;
					success = !!this.heal(Math.ceil(target.baseMaxhp));
					if (success && !target.isAlly(source)) {
						target.staleness = 'external';
					}
					if (!success) {
						this.add('-fail', target, 'heal');
						return this.NOT_FAIL;
					}
					return success;
				};
				if (move.id === 'magicpowder') move.onHit = function (target) {
					if (target.getTypes().join() === 'Psychic,Fairy' || !target.setType(['Psychic', 'Fairy'])) return false;
					this.add('-start', target, 'typechange', 'Psychic/Fairy');
				};
				if (pokemon.hasAbility('fairyaura')) move.accuracy = true;
				if (move.id === 'acidarmor') move.boosts = {def: 3};
				if (['craftyshield', 'flowershield'].includes(move.id)) move.boosts = {def: 1, spd: 1};
				if (['cut', 'sacredsword', 'secretsword', 'slash'].includes(move.id)) move.type = 'Steel';
				if (move.id === 'miracleeye') move.self = {boosts: {spa: 2}};
				if (move.id === 'nobleroar') move.boosts = {atk: -2, spa: -2};
				if (move.id === 'strangesteam') move.secondaries = [{volatileStatus: 'confusion'}]
				if (move.id === 'swordsdance') move.boosts = {atk: 3}
			},
			onHit(target, source, move) {
				if (['drainingkiss', 'sweetkiss'].includes(move.id) && target.status && target.status === 'slp') target.cureStatus()
				if (move.id === 'forestscurse') target.addVolatile('curse');
			},
			onSwitchIn(pokemon) {
				if (['armortail', 'battlearmor', 'shellarmor'].includes(pokemon.ability)) {
					this.hint(`${pokemon.name}'s shining armor boosted its Defense!`)
					this.boost({def: 1})
				}
				if (['dauntlessshield'].includes(pokemon.ability)) {
					this.hint(`The fairy king's shield protects ${pokemon.name}!`)
					this.boost({def: 1, spd: 1})
				}
				if (['powerofalchemy'].includes(pokemon.ability)) {
					this.hint(`${pokemon.name}'s shining armor boosted its Defense! ${pokemon.name}'s magical power boosted its Special Defense!`)
					this.boost({def: 1, spd: 1})
				}
				if (['intrepidsword'].includes(pokemon.ability)) {
					this.hint(`The fairy king's sword empowered ${pokemon.name}!`)
					this.boost({atk: 1, spa: 1})
				}
				if (['magicbounce', 'magicguard', 'mirrorarmor', 'pastelveil'].includes(pokemon.ability)) {
					this.hint(`${pokemon.name}'s magical power boosted its Special Defense!`)
					this.boost({spd: 1})
				}
				if (['magician'].includes(pokemon.ability)) {
					this.hint(`${pokemon.name}'s magical power boosted its Special Attack!`)
					this.boost({spa: 1})
				}
				if (['stancechange'].includes(pokemon.ability)) {
					this.boost({def: 1})
				}
			},
			onTryBoost(boost, target, source, effect) {
				if (effect?.id === 'kingsshield' && boost.atk) { boost.spa = -2; }
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Fairy Tale Field');
			},
		},
		target: "all",
		type: "Fairy",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	starlightarenafield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Starlight Arena Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'starlightarenafield',
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					this.boost({spa: 1});
					this.actions.useMove('wish', pokemon, {target: pokemon});
				},
			},
			fieldConditions: {
				healingwish: {
					onSwap(target, source) {
						BaseMoves.healingwish.condition!.onSwap!.call(this, target, source);
						if (target.fainted) return;
						const boosts = {atk: 1, spa: 1};
						this.boost(boosts, target);
						target.side.removeSlotCondition(target, 'healingwish');
					},
				},
				lunardance: {
					onSwap(target, source) {
						BaseMoves.lunardance.condition!.onSwap!.call(this, target, source);
						if (target.fainted) return;
						const boosts = {atk: 1, spa: 1};
						this.boost(boosts, target);
						target.side.removeSlotCondition(target, 'lunardance');
					},
				},
				wish: {
					onStart(pokemon, source) {
						this.effectState.hp = source.maxhp * 3 / 4;
						this.effectState.startingTurn = this.getOverflowedTurnCount();
						if (this.effectState.startingTurn === 255) {
							this.hint(`In Gen 8+, Wish will never resolve when used on the ${this.turn}th turn.`);
						}
					},
				},
				magicroom: {
					durationCallback(source, effect) {
						let modifiedDuration = 5;
						if (source?.hasAbility('persistent')) {
							this.add('-activate', source, 'ability: Persistent', '[move] Magic Room');
							modifiedDuration += 2;
						}
						modifiedDuration += 3;
						return modifiedDuration;
					},
				},
				trickroom: {
					durationCallback(source, effect) {
						let modifiedDuration = 5;
						if (source?.hasAbility('persistent')) {
							this.add('-activate', source, 'ability: Persistent', '[move] Trick Room');
							modifiedDuration += 2;
						}
						modifiedDuration += 3;
						return modifiedDuration;
					},
				},
				wonderroom: {
					durationCallback(source, effect) {
						let modifiedDuration = 5;
						if (source?.hasAbility('persistent')) {
							this.add('-activate', source, 'ability: Persistent', '[move] Wonder Room');
							modifiedDuration += 2;
						}
						modifiedDuration += 3;
						return modifiedDuration;
					},
				},
			},
			fieldAbilities: {
				marvelscale: {
					onModifyDef(def, pokemon) {
						return this.chainModify(1.5);
					},
				},
				shadowshield: {
					onSourceModifyDamage(damage, source, target, move) {
						if (target.hp >= target.maxhp) this.chainModify(0.5);
						if (target.getMoveHitData(move).typeMod > 0) this.chainModify(0.75);
					},
				},
				mirrorarmor: {
					onFoeTryMove(target, source, move) {
						const targetAllExceptions = ['perishsong', 'flowershield', 'rototiller'];
						if (move.target === 'foeSide' || (move.target === 'all' && !targetAllExceptions.includes(move.id))) {
							return;
						}

						const dazzlingHolder = this.effectState.target;
						if ((source.isAlly(dazzlingHolder) || move.target === 'all') && move.priority > 0.1) {
							this.attrLastMove('[still]');
							this.add('cant', dazzlingHolder, 'ability: Mirror Armor', move, `[of] ${target}`);
							return false;
						}
					},
				},
				victorystar: {
					onAllyBasePower(basePower, attacker, defender, move) {
						this.debug('Victory Star boost');
						return this.chainModify(1.5);
					},
				},
			},
			fieldType: 'Dark',
			naturePower: 'Moonblast',
			secretPower: {chance: 30, boosts: {spd: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (this.field.effectiveWeather() && !this.field.isWeather('deltastream')) return;
				if (move.id === 'meteorbeam') this.chainModify(2);
				if (move.id === 'lightthatburnsthesky') this.chainModify(1.3);
				if (move.type === 'Dark') {
					this.hint("The night sky boosted the attack!")
					this.chainModify(1.5)
				}
				if (move.type === 'Psychic') {
					this.hint('The astral energy boosted the attack!')
					this.chainModify(1.5)
				}
				if (move.type === 'Fairy') {
					this.hint('Starlight supercharged the attack!')
					this.chainModify(1.3)
				}
				if (['doomdesire'].includes(move.id)) {
					this.chainModify(4)
				}
				if (['blackholeeclipse', 'cometpunch', 'dracometeor', 'hyperspacefury', 'hyperspacehole',
					'lightthatburnsthesky', 'menacingmoonrazemaelstrom', 'meteorassault', 'meteormash', 'moongeistbeam',
					'searingsunrazesmash', 'spacialrend', 'sunsteelstrike', 'swift', 'tachyoncutter', 'terastarstorm'].includes(move.id)) {
					this.hint(`The astral energy boosted the attack!`)
					this.chainModify(2)
				}
				if (['aurorabeam', 'bloodmoon', 'dazzlinggleam', 'flashcannon', 'luminacrash', 'lusterpurge', 'mirrorbeam',
					'mirrorshot', 'moonblast', 'nightdaze', 'nightslash', 'photongeyser', 'prismaticlaser', 'signalbeam',
					'solarbeam', 'technoblast'].includes(move.id)) {
					this.hint(`Starlight surged through the attack!`)
					this.chainModify(1.5)
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.type === 'Dark' || ['solarbeam', 'solarblade'].includes(move.id)) move.fieldType = 'Fairy';
				if (move.id === 'doomdesire') move.fieldType = 'Fire';
				if (move.id === 'auroraveil') move.onTry = undefined;
				if (move.id === 'moonlight') move.onHit = function (pokemon) {
					let factor = 0.5;
					switch (pokemon.effectiveWeather()) {
					case 'sunnyday':
					case 'desolateland':
						factor = 0.667;
						break;
					case 'raindance':
					case 'primordialsea':
					case 'sandstorm':
					case 'hail':
					case 'snowscape':
						factor = 0.25;
						break;
					}
					factor = 0.75;
					const success = !!this.heal(this.modify(pokemon.maxhp, factor));
					if (!success) {
						this.add('-fail', pokemon, 'heal');
						return this.NOT_FAIL;
					}
					return success;
				};
				if (move.id === 'lunarblessing') move.onHit = function (pokemon) {
					const healMod = 0.33;
					const success = !!this.heal(this.modify(pokemon.maxhp, healMod));
					return pokemon.cureStatus() || success;
				};
				if (move.id === 'cosmicpower') move.boosts = {def: 2, spd: 2};
				if (move.id === 'flash') move.boosts = {accuracy: -2};
				if (move.id === 'geomancy') {
					move.flags.charge = undefined;
					move.condition = {}
					move.onTryMove = undefined 
				}
				if (move.id === 'meteorbeam') {
					move.flags.charge = undefined;
					move.condition = {}
					move.onTryMove = undefined 
				}
				if (move.id === 'meteorassault') {
					move.flags.charge = undefined;
					move.condition = {}
					move.onTryMove = undefined 
				}
			},
			onAfterMove(source, target, move) {
				if (move.id === 'lightthatburnsthesky' && source.moveThisTurnResult) this.field.clearBattlefield();
			},
			onSwitchIn(pokemon) {
				if (['illuminate'].includes(pokemon.ability)) {
					this.hint(`${pokemon.name}'s Illuminate flared up with starlight!`)
					this.boost({ spa: 2 }, pokemon);
					for (const allyActive of pokemon.allies()) {
						if (allyActive.hasAbility(['mirrorarmor'])) {
							this.hint(`${pokemon.name}'s dazzling shine put a spotlight on its partner!`)
							allyActive.addVolatile('spotlight');
						}
					}
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Starlight Arena Field');
			},
		},
		target: "all",
		type: "Fairy",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	newworldfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "New World Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'newworldfield',
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					this.boost({atk: 1, def: 1, spa: 1, spd: 1, spe: 1});
					pokemon.addVolatile('mustrecharge');
				},
			},
			fieldConditions: {
				lunardance: {
					onSwap(target, source) {
						BaseMoves.lunardance.condition!.onSwap!.call(this, target, source);
						if (target.fainted) return;
						const boosts = {atk: 1, def: 1, spa: 1, spd: 1, spe: 1};
						this.boost(boosts, target);
						target.side.removeSlotCondition(target, 'lunardance');
					},
				},
				magicroom: {
					durationCallback(source, effect) {
						let modifiedDuration = 5;
						if (source?.hasAbility('persistent')) {
							this.add('-activate', source, 'ability: Persistent', '[move] Magic Room');
							modifiedDuration += 2;
						}
						modifiedDuration += 3;
						return modifiedDuration;
					},
				},
				trickroom: {
					durationCallback(source, effect) {
						let modifiedDuration = 5;
						if (source?.hasAbility('persistent')) {
							this.add('-activate', source, 'ability: Persistent', '[move] Trick Room');
							modifiedDuration += 2;
						}
						modifiedDuration += 3;
						return modifiedDuration;
					},
				},
				wonderroom: {
					durationCallback(source, effect) {
						let modifiedDuration = 5;
						if (source?.hasAbility('persistent')) {
							this.add('-activate', source, 'ability: Persistent', '[move] Wonder Room');
							modifiedDuration += 2;
						}
						modifiedDuration += 3;
						return modifiedDuration;
					},
				},
			},
			fieldAbilities: {
				worldofnightmares: {
					onResidual(pokemon) {
						for (const foe of pokemon.foes()) {
							this.damage(Math.floor(foe.baseMaxhp / 32) * Math.min(64, foe.activeTurns) * 2, foe, pokemon);
						}
					},
				},
				protosynthesis: {
					onWeatherChange(pokemon) {
						pokemon.addVolatile('protosynthesis');
					},
				},
				quarkdrive: {
					onTerrainChange(pokemon, source, effect) {
						pokemon.addVolatile('quarkdrive');
					},
				},
				hadronengine: {
					onModifySpA() {
						return this.chainModify([5461, 4096]);
					},
				},
				orichalcumpulse: {
					onModifyAtk() {
						return this.chainModify([5461, 4096]);
					},
				},
				shadowshield: {
					onSourceModifyDamage(damage, source, target, move) {
						if (target.hp >= target.maxhp) this.chainModify(0.5);
						if (target.getMoveHitData(move).typeMod > 0) this.chainModify(0.75);
					},
				},
				victorystar: {
					onAllyBasePower(basePower, attacker, defender, move) {
						this.debug('Victory Star boost');
						return this.chainModify(1.5);
					},
				},
			},
			restoreOnResume: true,
			blocksCombinations: true,
			fieldType: 'Dark',
			naturePower: 'Spacial Rend',
			secretPower: {chance: 30, boosts: {atk: -1, def: -1, spa: -1, spd: -1, spe: -1}},
			camouflageCheckType: '???',
			camouflageType() {
				return this.sample(this.dex.types.names().filter(type => !['Shadow', 'Stellar'].includes(type)));
			},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onFieldStart() {
				for (const pokemon of this.getAllActive()) {
					this.singleEvent('SwitchIn', this.effect, this.effectState, pokemon);
				}
				if (this.field.weather) {
					this.field.clearWeather()
					this.hint(`The weather disappeared into space!`)
				}
			},
			onBasePower(basePower, source, target, move) {
				if (move.id === 'meteorbeam') this.chainModify(2);
				if (move.id === 'terastarstorm') this.chainModify(1.3);
				if (move.type === 'Dark') {
					this.hint("Infinity boosted the attack!")
					this.chainModify(1.5);
				}
				if (move.id === 'doomdesire') this.chainModify(4);
				if (['ancientpower', 'blackholeeclipse', 'bloodmoon', 'cometpunch', 'dracometeor', 'eternabeam', 'futuresight',
					'hyperspacefury', 'hyperspacehole', 'lightthatburnsthesky', 'meteormash', 'moonblast', 'spacialrend', 'swift',
					'tachyoncutter', 'terastarstorm', 'vacuumwave'].includes(move.id)) {
					this.hint('The astral energy boosted the attack!');
					this.chainModify(2);
				}
				if (['aeroblast', 'astralbarrage', 'aurorabeam', 'behemothbash', 'behemothblade', 'bleakwindstorm', 'blueflare',
					'boltstrike', 'collisioncourse', 'continentalcrush', 'coreenforcer', 'crushgrip', 'dazzlinggleam',
					'diamondstorm', 'doubleironbash', 'dragonascent', 'dragonenergy', 'dynamaxcannon', 'earthpower',
					'electrodrift', 'eruption', 'fierywrath', 'flashcannon', 'fleurcannon', 'freezeshock', 'freezingglare',
					'fusionbolt', 'fusionflare', 'genesissupernova', 'glaciallance', 'glaciate', 'hydrosteam', 'iceburn',
					'ivycudgel', 'judgment', 'landswrath', 'luminacrash', 'lusterpurge', 'magmastorm', 'malignantchain',
					'menacingmoonrazemaelstrom', 'mightycleave', 'mindblown', 'mirrorbeam', 'mirrorshot', 'mistball',
					'moongeistbeam', 'multiattack', 'mysticalpower', 'oblivionwing', 'originpulse', 'photongeyser', 'plasmafists',
					'powergem', 'precipiceblades', 'prismaticlaser', 'psyblade', 'psychoboost', 'psystrike', 'relicsong',
					'roaroftime', 'sacredfire', 'sacredsword', 'sandsearstorm', 'searingshot', 'searingsunrazesmash',
					'secretsword', 'seedflare', 'shadowforce', 'signalbeam', 'soulstealing7starstrike', 'spectralthief',
					'springtidestorm', 'steameruption', 'sunsteelstrike', 'surgingstrikes', 'technoblast', 'thousandarrows',
					'thousandwaves', 'thundercage', 'thunderclap', 'thunderouskick', 'vcreate', 'wickedblow', 'wildboltstorm'].includes(move.id)) {
					this.hint('The ethereal energy strenghtened the attack!');
					this.chainModify(1.5)
				}
				if (['bulldoze', 'magnitude', 'earthquake'].includes(move.id)) this.chainModify(0.25);
			},
			onModifyDef(def, target, source, move) {
				if (!target.isGrounded()) return this.chainModify(0.9);
			},
			onModifySpD(spd, target, source, move) {
				if (!target.isGrounded()) return this.chainModify(0.9);
			},
			onModifySpe(spe, pokemon) {
				if (pokemon.isGrounded()) {
					this.chainModify(0.75)
				}
			},
			onModifyMove(move, pokemon, target) {
				if (pokemon.speciesState.worldType && ((move.id === 'judgment' && !pokemon.getItem().onPlate) ||
					(move.id === 'multiattack' && !pokemon.getItem().onMemory))) move.type = pokemon.speciesState.worldType;
				if (move.id === 'takeheart') move.onHit = function (pokemon) {
					const boosted = !!this.boost({spa: 2, spd: 2});
					return pokemon.cureStatus() || boosted;
				};
				if (move.id === 'doomdesire') move.fieldType = 'Fire';
				if (['naturesmadness', 'ruination'].includes(move.id)) move.damageCallback = function (pokemon, target) {
					return this.clampIntRange(Math.floor(target.baseMaxhp / 2), 1);
				};
				if (move.id === 'moonlight') move.onHit = function (pokemon) {
					let factor = 0.5;
					switch (pokemon.effectiveWeather()) {
					case 'sunnyday':
					case 'desolateland':
						factor = 0.667;
						break;
					case 'raindance':
					case 'primordialsea':
					case 'sandstorm':
					case 'hail':
					case 'snowscape':
						factor = 0.25;
						break;
					}
					factor = 0.75;
					const success = !!this.heal(this.modify(pokemon.maxhp, factor));
					if (!success) {
						this.add('-fail', pokemon, 'heal');
						return this.NOT_FAIL;
					}
					return success;
				};
				if (['junglehealing', 'lunarblessing'].includes(move.id)) move.onHit = function (pokemon) {
					const healMod = 0.33;
					const success = !!this.heal(this.modify(pokemon.maxhp, healMod));
					return pokemon.cureStatus() || success;
				};
				if (move.id === 'heartswap') move.onAfterHit = function (target, source, move) {
					const split = BaseMoves.painsplit.onHit;
					if (typeof split === 'function') split.call(this, target, source, move);
				};
				if (move.id === 'cosmicpower') move.boosts = {def: 2, spd: 2};
				if (move.id === 'darkvoid') move.accuracy = 100;
				if (move.id === 'flash') move.boosts = {accuracy: -2};
				if (move.id === 'meteorbeam') {
					move.flags.charge = undefined;
					move.condition = {}
					move.onTryMove = undefined 
				}
			},
			onTryMove(pokemon, target, move) {
				if (move.id === 'fissure' || move.weather) {
					if (move.weather) this.hint('The weather drifted off into space...')
					this.add('-fail', pokemon, `move: ${move.name}`);
					this.attrLastMove('[still]');
					return null;
				}
			},
			onHit(target, source, move) {
				if (['geomancy', 'terastarstorm'].includes(move.id)) {
					 this.field.setBattlefield('starlightarenafield');
					 this.hint('The world was regenerated!');
				}
			},
			onUpdate(pokemon) {
				if (this.field.getPseudoWeather('gravity')) {
					this.hint('The world\'s matter reformed');
					if (this.field.setBattlefield('starlightarenafield', pokemon)) {
						this.field.battlefieldState.previous = {id: this.effect.id, state: this.effectState, turn: this.turn};
						this.field.battlefieldState.duration = this.field.pseudoWeather.gravity.duration;
					}
				}
			},
			onType(types, pokemon) {
				if (pokemon.speciesState.worldType) return [pokemon.speciesState.worldType];
			},
			onSwitchIn(pokemon) {
				if (!(pokemon.species.baseSpecies === 'Arceus' && pokemon.hasAbility('multitype')) &&
					!(pokemon.species.baseSpecies === 'Silvally' && pokemon.hasAbility(['rkssystem', 'silvallycrest']))) return;
				const current = pokemon.getTypes()[0];
				const type = this.sample(this.dex.types.names().filter(type => !['Shadow', 'Stellar', current].includes(type)));
				pokemon.speciesState.worldType = type;
				this.add('-start', pokemon, 'typechange', type, '[from] ability: ' + pokemon.getAbility().name);
			},
			onResidual(pokemon) {
				this.singleEvent('SwitchIn', this.effect, this.effectState, pokemon);
			},
			onSetWeather() {
				return false;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				for (const pokemon of this.getAllActive()) {
					if (!pokemon.speciesState.worldType) continue;
					delete pokemon.speciesState.worldType;
					this.add('-end', pokemon, 'typechange', '[silent]');
				}
				this.add('-fieldend', 'move: New World Field');
			},
		},
		target: "all",
		type: "Fairy",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	inversefield: { 
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Inverse Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'inversefield',
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					pokemon.setType('Normal')
					this.add('-start', pokemon, 'typechange', 'Normal');
					pokemon.setAbility('normalize')
					this.add('-ability', pokemon, 'Normalize', '[from] item: Magical Seed');
				},
			},
			fieldType: 'Normal',
			naturePower: 'Trick Room',
			secretPower: {chance: 30, volatileStatus: 'confusion'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onNegateImmunity() {
				return false;
			},
			onEffectivenessPriority: 1, // As taken from the inverse mod ruleset
			onEffectiveness(typeMod, target, type, move) {
				// The effectiveness of Freeze Dry on Water isn't reverted
				if ((move.id === 'freezedry' && type === 'Water') || (move.id === 'venamskiss' && type === 'Steel')) return;
				if (move && !this.dex.getImmunity(move, type) && !target?.hasItem('ringtarget')) typeMod--;
				if (move.terrainType && !this.dex.getImmunity(move.terrainType, type) && !target?.hasItem('ringtarget')) typeMod--;
				// Ignore normal effectiveness, prevents bug with Tera Shell
				if (typeMod || move.terrainType) return -typeMod;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Inverse Field');
			},
		},
		target: "all",
		type: "Normal",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	psychicterrain: {
		inherit: true,
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					this.boost({spa: 2});
					pokemon.addVolatile('confusion')
				},
			},
			fieldConditions: {
				magicroom: {
					durationCallback(source, effect) {
						let modifiedDuration = 5;
						if (source?.hasAbility('persistent')) {
							this.add('-activate', source, 'ability: Persistent', '[move] Magic Room');
							modifiedDuration += 2;
						}
						if ((source?.item === 'amplifieldrock' && !source.hasAbility('klutz') && !source.volatiles['embargo']) || (!this.field.battlefield)) {
							modifiedDuration += 3;
						}
						return modifiedDuration;
					},
				},
				trickroom: {
					durationCallback(source, effect) {
						let modifiedDuration = 5;
						if (source?.hasAbility('persistent')) {
							this.add('-activate', source, 'ability: Persistent', '[move] Trick Room');
							modifiedDuration += 2;
						}
						if (source?.hasItem('amplifieldrock') ||
							(!this.field.battlefield)) {
							modifiedDuration += 3;
						}
						return modifiedDuration;
					},
				},
				wonderroom: {
					durationCallback(source, effect) {
						let modifiedDuration = 5;
						if (source?.hasAbility('persistent')) {
							this.add('-activate', source, 'ability: Persistent', '[move] Wonder Room');
							modifiedDuration += 2;
						}
						if (source?.hasItem('amplifieldrock') ||
							(!this.field.battlefield)) {
							modifiedDuration += 3;
						}
						return modifiedDuration;
					},
				},
				gravity: {
					durationCallback(source, effect) {
						let modifiedDuration = 5;
						if (source?.hasAbility('persistent')) {
							this.add('-activate', source, 'ability: Persistent', '[move] Gravity');
							modifiedDuration += 2;
						}
						if (source?.hasItem('amplifieldrock') || (!this.field.battlefield)) {
							modifiedDuration += 3;
						}
						return modifiedDuration;
					},
				},
			},
			fieldAbilities: {
				powerspot: {
					onAllyBasePower(basePower, attacker, defender, move) {
						if (attacker !== this.effectState.target) {
							this.debug('Power Spot boost');
							return (!this.field.battlefield)? this.chainModify(1.5) : this.chainModify([5325, 4096]);
						}
					},
				},
				purepower: {
					onModifyAtk: null,
					onModifySpA(spa) {
						return this.chainModify(2);
					},
				},
				zenmode: {
					onResidual(pokemon) {
						if (pokemon.baseSpecies.name === 'Darmanitan' && pokemon.hasItem('darmanitancrest')) return;
						if (pokemon.baseSpecies.baseSpecies !== 'Darmanitan' || pokemon.transformed) {
							return;
						}
						if ((pokemon.hp <= pokemon.maxhp / 2 || (!this.field.battlefield)) && !['Zen', 'Galar-Zen'].includes(pokemon.species.forme)) {
							pokemon.addVolatile('zenmode');
						} else {
							if (pokemon.hp > pokemon.maxhp / 2 && ['Zen', 'Galar-Zen'].includes(pokemon.species.forme)) {
							pokemon.addVolatile('zenmode');
							pokemon.removeVolatile('zenmode');
						}
						}
					},
				},
			},
			fieldType: 'Psychic',
			naturePower: 'Psychic',
			secretPower: {chance: 30, volatileStatus: 'confusion'},
			effectType: 'Terrain',
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem(['terrainextender', 'amplifieldrock'])) {
					return 8;
				}
				return 5;
			},
			onTryHitPriority: 4,
			onTryHit(target, source, effect) {
				if (this.field.isBattlefield('chessboardfield') && source.speciesState.piece === 'king') return;
				if (effect && (effect.priority <= 0.1 || effect.target === 'self')) {
					return;
				}
				if (target.isSemiInvulnerable() || target.isAlly(source)) return;
				if (!target.isGrounded()) {
					const baseMove = this.dex.moves.get(effect.id);
					if (baseMove.priority > 0) {
						this.hint("Psychic Terrain doesn't affect Pokémon immune to Ground.");
					}
					return;
				}
				this.add('-activate', target, 'move: Psychic Terrain');
				return null;
			},
			onBasePowerPriority: 6,
			onBasePower(basePower, attacker, defender, move) {
				if (move.type === 'Psychic' && (attacker.isGrounded() || attacker.hasAbility(['solaridol', 'lunaridol'])) && !attacker.isSemiInvulnerable()) {
					this.debug('psychic terrain boost');
					this.hint("The Psychic Terrain strenghened the attack!")
					if (this.field.isBattlefield(['blessedfield', 'glitchfield'])) this.chainModify(1.5 / 1.2);
					else if (this.field.isBattlefield('deepearthfield')) this.chainModify(1.5 / 1.3);
					else if (!this.field.isBattlefield('starlightarenafield') || (this.field.effectiveWeather() && !this.field.isWeather('deltastream'))) {
						this.chainModify(this.field.battlefield ? 1.3 : 1.5);
					}
				}
				if (['aurasphere', 'focusblast', 'hex', 'hiddenpower', 'magicalleaf', 'mindblown', 'moonblast', 'mysticalfire', 'secretpower'].includes(move.id)) {
					this.hint('The psychic energy boosted the attack!');
					this.chainModify(1.5);
				}
			},
			onFieldStart(field, source, effect) {
				if (effect?.effectType === 'Ability') {
					this.add('-fieldstart', 'move: Psychic Terrain', '[from] ability: ' + effect.name, `[of] ${source}`);
				} else {
					this.add('-fieldstart', 'move: Psychic Terrain');
				}
			},
			onSwitchIn(pokemon) {
				if (['anticipation', 'forewarn'].includes(pokemon.ability)) this.boost({spa: this.field.battlefield ? 1 : 2});
			},
			onModifyAccuracyPriority: 10,
			onModifyAccuracy(accuracy, target, source, move) {
				if (!this.field.battlefield && move.category === 'Status' && typeof accuracy === 'number' && target.hasAbility('magician') && !this.suppressingAbility(target)) {
					this.debug('Setting accuracy to 50');
					return Math.min(accuracy, 50);
				}
			},
			onModifySpePriority: 10,
			onModifySpe(spe, pokemon) {
				if (!this.field.battlefield && pokemon.hasAbility('telepathy')) return this.chainModify(2);
			},
			onModifyMove(move, pokemon, target) {
				if (this.field.battlefield) return;
				if (move.id === 'calmmind') move.boosts = {spa: 2, spd: 2};
				if (move.id === 'cosmicpower') move.boosts = {def: 2, spd: 2};
				if (move.id === 'esperwing') move.secondaries = [{chance: 100, self: {boosts: {spe: 2}}}];
				if (move.id === 'hypnosis') move.accuracy = 90;
				if (move.id === 'kinesis') {
					move.boosts = {accuracy: -2};
					move.self = {boosts: {atk: 2, spa: 2}};
				}
				if (move.id === 'meditate') move.boosts = {atk: 2, spa: 2};
				if (['mindreader', 'miracleeye', 'psychup'].includes(move.id)) move.self = {boosts: {spa: 2}};
				if (move.id === 'mysticalpower') move.secondaries = [{chance: 100, self: {boosts: {spa: 2}}}];
				if (move.id === 'nastyplot') move.boosts = {spa: 3};
				if (move.id === 'psyshieldbash') move.secondaries = [{chance: 100, self: {boosts: {def: 1, spd: 1}}}];
				if (move.id === 'shatteredpsyche') move.secondaries = [{volatileStatus: 'confusion'}]
				if (move.id === 'telekinesis') move.boosts = {def: -2, spd: -2};
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Psychic Terrain');
			},
		},
	},
	dimensionalfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Dimensional Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'dimensionalfield',
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					this.boost({def: 1});
					this.actions.useMove('trickroom', pokemon, {target: pokemon});
				},
			},
			fieldConditions: {
				magicroom: {
					durationCallback() {
						return this.random(3, 9);
					},
				},
				trickroom: {
					durationCallback() {
						return this.random(3, 9);
					},
				},
				wonderroom: {
					durationCallback() {
						return this.random(3, 9);
					},
				},
				gravity: {
					durationCallback() {
						return this.random(3, 9);
					},
				},
				shadowsky: {
					onWeather(target) {
						let mod = 2;
						this.damage(target.baseMaxhp*mod / 16);
					},
				},
			},
			fieldItems: {
				goldenapple: {
					onAfterMoveSecondarySelf(pokemon, target, move) {
						if (pokemon.species.id === 'pangoro' && move.totalDamage) this.heal(move.totalDamage / 4, pokemon);
					},
				},
				souldew: {
					onEffectiveness(typeMod, target, type, move) {
						if (!target || !['Latios', 'Latias'].includes(target.species.baseSpecies)) return;
						if (['Dark', 'Ghost'].includes(move.type)) return type === target.getTypes()[0] ? -1 : 0;
					},
					onBasePower(basePower, source, target, move) {
						if (!['Latios', 'Latias'].includes(source.species.baseSpecies)) return;
						if (['Dragon', 'Psychic'].includes(move.type)) return this.chainModify([4915, 4096]);
						if (move.type === 'Dark') return this.chainModify(1.5);
					},
				},
			},
			fieldAbilities: {
				beadsofruin: {
					onAnyModifySpD(spd, target, source, move) {
						if (target.isAlly(this.effectState.target)) return;
						return BaseAbilities.beadsofruin.onAnyModifySpD!.call(this, spd, target, source, move);
					},
				},
				swordofruin: {
					onAnyModifyDef(def, target, source, move) {
						if (target.isAlly(this.effectState.target)) return;
						return BaseAbilities.swordofruin.onAnyModifyDef!.call(this, def, target, source, move);
					},
				},
				tabletsofruin: {
					onAnyModifyAtk(atk, source, target, move) {
						if (source.isAlly(this.effectState.target)) return;
						return BaseAbilities.tabletsofruin.onAnyModifyAtk!.call(this, atk, source, target, move);
					},
				},
				vesselofruin: {
					onAnyModifySpA(spa, source, target, move) {
						if (source.isAlly(this.effectState.target)) return;
						return BaseAbilities.vesselofruin.onAnyModifySpA!.call(this, spa, source, target, move);
					},
				},
				darkaura: {
					onAfterMoveSecondarySelf(pokemon, target, move) {
						if (move.totalDamage) this.heal(move.totalDamage / 4, pokemon);
					},
				},
				perishbody: {
					onDamagingHit(damage, target, source, move) {
						if (!this.checkMoveMakesContact(move, source, target)) return;
						source.addVolatile('trapped', source, move, 'trapper');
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
				shadowshield: {
					onSourceModifyDamage(damage, source, target, move) {
						const fieldMod = 1;
						this.debug('Shadow Shield weaken');
						return this.chainModify(0.5*fieldMod);
					},
				},
				beastboost: {
					onSourceAfterFaint(length, target, source, effect) {
						let mod = 2;
						if (effect && effect.effectType === 'Move') {
							const bestStat = source.getBestStat(true, true);
							this.boost({ [bestStat]: length*mod }, source);
						}
					},
				},
				pressure: {
					onDeductPP(target, source) {
						if (target.isAlly(source)) return;
						return 2;
					},
				},
				shadowtag: {
					onFoeTrapPokemon(pokemon) {
						if (pokemon.hasType('Ghost') && !pokemon.hasAbility('shadowtag') && pokemon.isAdjacent(this.effectState.target)) {
							if (!pokemon.trapped) pokemon.trapped = 'hidden';
						} else {
							BaseAbilities.shadowtag.onFoeTrapPokemon!.call(this, pokemon);
						}
					},
				},
				souleater: {
					onTryHit(target, source, move) {
						if (source !== target && (move.type === 'Ghost' || (move.type === 'Dark'))) {
							if (!this.heal(target.baseMaxhp / 4, target)) this.add('-immune', target, '[from] ability: Soul Eater');
							return null;
						}
					},
					onResidual(pokemon) {
						this.heal(pokemon.baseMaxhp / 16);
					},
				},
			},
			statusShields: ['obstruct'],
			amuletBlocksCrit: true,
			fieldType: 'Dark',
			naturePower: 'Dark Pulse',
			secretPower: {chance: 30, volatileStatus: 'flinch'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.type === 'Dark') {
					this.hint("The darkness is here...")
					this.chainModify(1.5);
				}
				if (move.type === 'Shadow') {
					this.hint("The shadow is strengthened...")
					this.chainModify(1.5);
				}
				if (move.type === 'Ghost') {
					this.hint("The evil aura powered up the attack...")
					this.chainModify(1.3);
				}
				if (move.type === 'Fairy') {
					this.hint("The evil aura depleted the attack!")
					this.chainModify(0.5);
				}
				if (move.id === 'blackholeeclipse') this.chainModify(2);
				if (['dynamaxcannon', 'eternabeam', 'hyperspacefury', 'hyperspacehole', 'roaroftime', 'shadowforce', 'spacialrend'].includes(move.id)) {
					this.hint('The attack has been corrupted');
					this.chainModify(1.5);
				}
				if (['bitterblade', 'bittermalice', 'fierywrath', 'freezingglare', 'lashout', 'outrage', 'ragingfury', 'stompingtantrum', 'temperflare', 'thrash', 'thunderouskick'].includes(move.id)) {
					this.hint('The rage continues.');
					this.chainModify(1.5);
				}
				if (['darkpulse', 'nightdaze'].includes(move.id)) {
					this.hint('The attack has been corrupted');
					this.chainModify(1.2);
				};
				if (['freezeshock', 'glaciate', 'iceburn', 'precipiceblades', 'seedflare'].includes(move.id) || (['blizzard', 'coldtruth', 'sheercold'].includes(move.id) && this.field.battlefieldState.transformation === 1)) {
					this.chainModify(1.3)
				}
			},
			onModifyDefPriority: 10,
			onModifyDef(def, target, source, move) {
				if (target.hasType('Ghost')) return this.chainModify(1.5);
			},
			onModifySpDPriority: 10,
			onModifySpD(spd, target, source, move) {
				if (target.hasType('Ghost')) return this.chainModify(1.5);
			},
			onModifyMove(move, pokemon, target) {
				if (['darkpulse', 'nightdaze', 'darkvoid'].includes(move.id)) move.accuracy = true;
				if (move.id === 'dragonrage') move.damage = 140;
				if (move.id === 'embargo') move.onHit = function (t, s, m) {t.addVolatile('trapped', s, m, 'trapper')};
				if (['oblivionwing', 'ruination'].includes(move.id)) move.status = toID('ptr');
				if (move.id === 'rage') {
					move.type = 'Dark';
					move.basePower = 60;
					move.self = {boosts: { atk: 1} };
				}
			},
			onModifyPriority(priority, pokemon, target, move) {
				if (move.id === 'quash') return priority + 1;
			},
			onChargeMove(pokemon, target, move) {
				if (['phantomforce', 'shadowforce'].includes(move.id)) {
					this.attrLastMove('[still]');
					this.addMove('-anim', pokemon, move.name, target);
					return false;
				}
			},
			onTryAddVolatile(status, pokemon, target, move) {
				if (status.id !== 'twoturnmove' || !['bounce', 'dig', 'dive', 'fly', 'skydrop'].includes(move.id)) return;
				if (!pokemon.hasType('Shadow')) {
					this.hint(`The corrupted field damaged ${pokemon.name}!`);
					this.damage(pokemon.baseMaxhp / 4, pokemon, pokemon);
				}
				if (move.id === 'skydrop' && !target.hasType('Shadow')) this.damage(target.baseMaxhp / 4, target, pokemon);
				if (!pokemon.hp || !target.hp) return false;
			},
			onWeatherChange() {
				const state = this.field.weatherState;
				if (state.duration && !state.dimensional) {
					state.duration = this.random(3, 9);
					state.dimensional = true;
				}
			},
			onTerrainChange() {
				const state = this.field.terrainState;
				if (state.duration && !state.dimensional) {
					state.duration = this.random(3, 9);
					state.dimensional = true;
				}
			},
			onTryMove(source, target, move) {
				if (['luckychant', 'teatime'].includes(move.id)) {
					this.add('-fail', source,);
					this.attrLastMove('[still]');
					return null;
				}
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility('angershell')) this.boost({atk: 1, spa: 1, spe: 1, def: -1, spd: -1}, pokemon);
				if (pokemon.hasAbility(['angerpoint', 'justified'])) this.boost({atk: 1});
				if (pokemon.hasAbility('berserk')) this.boost({spa: 1});
				if (pokemon.hasAbility('rattled')) this.boost({spe: 1});
				if (pokemon.hasAbility('download')) {
					const type = this.sample(this.dex.types.names().filter(type => !['Shadow', 'Stellar'].includes(type)));
					if (pokemon.setType(type)) this.add('-start', pokemon, 'typechange', type, '[from] ability: Download');
				}
				if (pokemon.hasAbility('pressure')) {
					let activated = false;
					for (const target of pokemon.adjacentFoes()) {
						if (!activated) {
							this.add('-ability', pokemon, 'Pressure', 'boost');
							activated = true;
						}
						if (target.volatiles['substitute']) {
							this.add('-immune', target);
						} else {
							this.boost({def: -1, spd: -1}, target, pokemon, null, true);
						}
					}
				}
				if (pokemon.hasAbility('unnerve')) {
					let activated = false;
					for (const target of pokemon.adjacentFoes()) {
						if (!activated) {
							this.add('-ability', pokemon, 'Unnerve', 'boost');
							activated = true;
						}
						if (target.volatiles['substitute']) {
							this.add('-immune', target);
						} else {
							this.boost({spe: -1}, target, pokemon, null, true);
						}
					}
				}
			},
			onResidualOrder: 28,
			onResidualSubOrder: 2,
			onResidual(pokemon) {
				if (pokemon.volatiles['healblock']) this.damage(pokemon.baseMaxhp / 16, pokemon);
				if (!pokemon.hp) return;
				if (pokemon.status === 'slp' || pokemon.hasAbility('comatose')) {
					this.damage(pokemon.baseMaxhp / 16, pokemon);
					this.hint(`${pokemon.name}'s dream is corrupted by the dimension!`);
				}
				if (pokemon.hasAbility('download')) {
					const type = this.sample(this.dex.types.names().filter(type => !['Shadow', 'Stellar'].includes(type)));
					if (pokemon.setType(type)) this.add('-start', pokemon, 'typechange', type, '[from] ability: Download');
				}
			},
			onAfterMove(source, target, move) {
				if (move.flags.charge && !source.moveThisTurnResult) return;
				if (['blizzard', 'coldtruth', 'sheercold'].includes(move.id)) this.field.battlefieldState.transformation +=1;
				if (['freezeshock', 'glaciate', 'iceburn'].includes(move.id)) this.field.battlefieldState.transformation +=2;
				if (move.id === 'precipiceblades') {this.hint('The field went up in flames!'); this.field.setBattlefield('infernalfield'); }
				if (['purify', 'seedflare'].includes(move.id)) {this.hint('The dimension was purified!'); this.field.clearBattlefield(); }
				if (this.field.battlefieldState.transformation >= 2) {this.hint('The dimension froze up!'); this.field.setBattlefield('frozendimensionalfield', source);}
			},
			onFieldStart(target, source, sourceEffect) {
				this.field.battlefieldState.transformation = 0;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Dimensional Field');
			},
		},
		target: "all",
		type: "Dark",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	hauntedfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Haunted Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'hauntedfield',
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					this.boost({def: 1, spd: 1});
					pokemon.trySetStatus('brn', pokemon);
				},
			},
			fieldAbilities: {
				perishbody: {
					onDamagingHit(damage, target, source, move) {
						if (!this.checkMoveMakesContact(move, source, target)) return;
						source.addVolatile('trapped', source, move, 'trapper');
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
				cursedbody: {
					onDamagingHit(damage, target, source, move) {
						if (source.volatiles['disable']) return;
						if (!move.isMax && !move.flags['futuremove'] && move.id !== 'struggle') {
							if (this.randomChance(3, 10)) {
								source.addVolatile('disable', this.effectState.target);
							}
						}
						if (!target.hp) {
							source.addVolatile('disable', this.effectState.target);
						}
					},
				},
				powerspot: {
					onAllyBasePower(basePower, attacker, defender, move) {
						if (attacker !== this.effectState.target) {
							this.debug('Power Spot boost');
							return this.chainModify(1.5);
						}
					},
				},
				shadowtag: {
					onStart(pokemon) {
						for (const target of pokemon.foes()) {
							if (target.item) {
								this.add('-item', target, target.getItem().name, '[from] ability: Frisk', `[of] ${pokemon}`);
							}
						}
					},
				},
				resuscitation: {
					onBeforeFaint(pokemon) {
						if (!['parasaevian', 'parasectaevian'].includes(pokemon.baseSpecies.id)) return;
						this.add('-ability', pokemon, 'Resuscitation');
						pokemon.formeChange(pokemon.baseSpecies.name + '-Zombie', this.effect, true);
						pokemon.faintQueued = false;
						pokemon.hp = pokemon.maxhp;
						this.add('-heal', pokemon, pokemon.getHealth, '[from] ability: Resuscitation');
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
						return false;
					},
				},
				souleater: {
					onResidual(pokemon) {
						this.heal(pokemon.baseMaxhp / 16);
					},
				},
			},
			bindingDivisors: {firespin: 6},
			fieldType: 'Ghost',
			naturePower: 'Phantom Force',
			secretPower: {chance: 30, volatileStatus: 'curse'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (['burningjealousy', 'bitterblade', 'torchsong'].includes(move.id)) this.chainModify(1.5);
				if (move.type === 'Ghost') {
					this.hint("The evil aura powered up the attack!")
					this.chainModify(1.5);
				}
				if (['firespin', 'flameburst', 'flamecharge', 'inferno'].includes(move.id)) {
					this.hint('Will-o-wisps joined the attack...');
					this.chainModify(1.5);
				}
				if (['astonish', 'boneclub', 'bonerush', 'bonemerang'].includes(move.id)) {
					this.hint('Boo!');
					this.chainModify(1.5);
				}
				if (move.id === 'shadowbone') {
					this.hint('Spooky scary skeletons!');
					this.chainModify(1.2);
				}
				if (['judgment', 'originpulse', 'purify', 'sacredfire'].includes(move.id)) {
					this.hint('The evil spirits have been exorcised!');
					this.chainModify(1.3);
				}
				if (move.id === 'dazzlinggleam') {
					this.hint('The evil spirits have been forced back!');
					this.chainModify(1.3);
				}
			},
			onModifyMovePriority: -5,
			onModifyMove(move, source) {
				if (['firespin', 'flameburst', 'flamecharge', 'inferno'].includes(move.id)) move.fieldType = 'Ghost';
				if (move.type === 'Ghost') move.ignoreImmunity = true;
				if (move.id === 'curse') move.onHit = function (target, source) {
					this.directDamage(source.maxhp / 4, source, source);
				};
				if (move.id === 'destinybond') move.onPrepareHit = undefined;
				if (move.id === 'infernalparade') move.basePowerCallback = (pokemon, target, move) => move.basePower * 2;
				if (['firespin', 'meanlook'].includes(move.id)) move.target = 'allAdjacentFoes';
				if (move.id === 'bittermalice') move.boosts = {spa: -1};
				if (move.id === 'scaryface') move.boosts = {spe: -3};
				if (['hypnosis', 'willowisp'].includes(move.id)) move.accuracy = 90;
				if (move.id === 'lick') move.secondaries = [{chance: 100, status: 'par'}];
				if (move.id === 'magicpowder') move.status = toID('slp');
				if (move.id === 'nightshade') move.damage = Math.floor(source.level * 1.5);
				if (move.id === 'ominouswind') move.secondaries = [{chance: 20, self: {boosts: {atk: 1,def: 1,spa: 1,spd: 1,spe: 1}}}];
				if (move.id === 'spite') move.onHit = function (t) {
					let move: Move | ActiveMove | null = t.lastMove;
					if (!move || move.isZ) return false;
					if (move.isMax && move.baseMove) move = this.dex.moves.get(move.baseMove);

					const ppDeducted = t.deductPP(move.id, 6);
					if (!ppDeducted) return false;
					this.add("-activate", t, 'move: Spite', move.name, ppDeducted);
				}
			},
			onChargeMove(pokemon, target, move) {
				if (['phantomforce', 'shadowforce'].includes(move.id)) {
					this.attrLastMove('[still]');
					this.addMove('-anim', pokemon, move.name, target);
					return false;
				}
			},
			onEffectiveness(typeMod, target, type, move) {
				if (move.id === 'spiritbreak' && type === 'Ghost') return 1;
				if (move.fieldType) return typeMod + this.dex.getEffectiveness(move.fieldType, type);
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility('rattled')) this.boost({spe: 1});
			},
			onAfterMove(source, target, move) {
				if (['judgment', 'originpulse', 'purify', 'sacredfire'].includes(move.id)) this.field.setBattlefield('blessedfield');
				if (['dazzlinggleam', 'flash'].includes(move.id)) this.field.clearBattlefield();
			},
			onTryBoost(boost, target, source, effect) {
				if (boost.spa && ['grimneigh', 'asonespectrier'].includes(effect?.id)) boost.spa *= 2;
			},
			onResidualOrder: 28,
			onResidualSubOrder: 2,
			onResidual(pokemon) {
				if (!pokemon.hp) return;
				if (!pokemon.hasType('Ghost') && (pokemon.status === 'slp' || pokemon.hasAbility('comatose'))) {
					this.damage(pokemon.baseMaxhp / 16, pokemon);
				}
				if (pokemon.hasAbility('wanderingspirit')) this.boost({spe: -1});
			},
			onDamage(damage, target, source, effect) {
				if (effect.id === 'nightmare') return target.baseMaxhp / 3;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Haunted Field');
			},
		},
		target: "all",
		type: "Ghost",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	bewitchedwoodsfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Bewitched Woods Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'bewitchedwoodsfield',
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					this.boost({spd: 1});
					pokemon.addVolatile('ingrain');
				},
			},
			fieldAbilities: {
				flowergift: {
					onUpdate(pokemon) {
						if (!pokemon.hp || !pokemon.isActive || pokemon.transformed || pokemon.baseSpecies.baseSpecies !== 'Cherrim') return;
						const sunny = true;
						const forme = sunny ? 'Cherrim-Sunshine' : 'Cherrim';
						if (pokemon.species.name !== forme) pokemon.formeChange(forme, this.effect, false, '0', '[msg]');
					},
					onAllyModifyAtk(atk, pokemon) {
						if (this.effectState.target.baseSpecies.baseSpecies !== 'Cherrim') return;
						return this.chainModify(1.5);
					},
					onAllyModifySpD(spd, pokemon) {
						if (this.effectState.target.baseSpecies.baseSpecies !== 'Cherrim') return;
						return this.chainModify(1.5);
					},
				},
				cottondown: {
					onDamagingHit(damage, target, source, move) {
						let activated = false;
						for (const pokemon of this.getAllActive()) {
							if (pokemon === target || pokemon.fainted) continue;
							if (!activated) {
								this.add('-ability', target, 'Cotton Down');
								activated = true;
							}
							this.boost({spe: -2}, pokemon, target, null, true);
						}
					},
				},
				powerspot: {
					onAllyBasePower(basePower, attacker, defender, move) {
						if (attacker !== this.effectState.target) {
							this.debug('Power Spot boost');
							return this.chainModify(1.5);
						}
					},
				},
				effectspore: {
					onDamagingHit(damage, target, source, move) {
						if (this.checkMoveMakesContact(move, source, target) && !source.status && source.runStatusImmunity('powder')) {
							let chance = 50;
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
					onAllyTryBoost(boost, target, source, effect) {
						if (source && target === source) return;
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
						if (source && target !== source && effect && effect.id !== 'yawn') {
							this.debug('interrupting setStatus with Flower Veil');
							if (effect.name === 'Synchronize' || (effect.effectType === 'Move' && !effect.secondaries)) {
								const effectHolder = this.effectState.target;
								this.add('-block', target, 'ability: Flower Veil', `[of] ${effectHolder}`);
							}
							return null;
						}
					},
					onAllyTryAddVolatile(status, target) {
						if (status.id === 'yawn') {
							this.debug('Flower Veil blocking yawn');
							const effectHolder = this.effectState.target;
							this.add('-block', target, 'ability: Flower Veil', `[of] ${effectHolder}`);
							return null;
						}
					},
				},
			},
			fieldConditions: {
				grassyterrain: {
					durationCallback(source, target, effect) {
						return effect?.id === 'bloomdoom' && !source?.hasItem('everstone') ? 3 : 8;
					},
				},
			},
			fieldType: 'Fairy',
			naturePower: 'Dazzling Gleam',
			secretPower() {
				return {chance: 30, status: this.sample(['psn', 'par', 'slp'])};
			},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.type === 'Fairy') {
					this.hint("The fairy aura amplified the attack's power!");
					this.chainModify(1.5);
				};
				if (move.type === 'Grass') {
					this.hint("Flourish!");
					this.chainModify(1.5);
				};
				if (move.type === 'Dark') {
					this.hint("The dark aura amplified the attack's power!");
					this.chainModify(1.3);
				};
				if (['hex', 'mysticalfire', 'spiritbreak'].includes(move.id)) {
					this.hint("Magic aura amplified the attack!");
					this.chainModify(1.5);
				};
				if (['aurorabeam', 'bubblebeam', 'chargebeam', 'flashcannon', 'hyperbeam', 'icebeam', 'magicalleaf', 'mirrorbeam', 'psybeam', 'signalbeam'].includes(move.id)) {
					this.hint("Magic aura amplified the attack!");
					this.chainModify(1.4);
				};
				if (['darkpulse', 'moonblast', 'nightdaze', 'vorpalblade'].includes(move.id)) {
					this.hint("The forest is cursed with nightfall!");
					this.chainModify(1.2);
				}
			},
			onEffectiveness(typeMod, target, type, move) {
				if (move.type === 'Fairy' && type === 'Steel') return 1;
				if (move.type === 'Fairy' && type === 'Dark') return 0;
				if (move.type === 'Dark' && type === 'Fairy') return 0;
				if (move.type === 'Poison' && type === 'Grass') return 0;
				if (type === 'Fairy' && typeMod > 0 && target?.alliesAndSelf().some(p => p.hasAbility('pastelveil') && !this.suppressingAbility(p))) return 0;
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'nightshade') move.damage = Math.floor(pokemon.level * 1.5);
				if (move.id === 'moonlight') move.onHit = function (pokemon) {
					let factor = 0.5;
					switch (pokemon.effectiveWeather()) {
					case 'sunnyday':
					case 'desolateland':
						factor = 0.667;
						break;
					case 'raindance':
					case 'primordialsea':
					case 'sandstorm':
					case 'hail':
					case 'snowscape':
						factor = 0.25;
						break;
					}
					factor = 0.75;
					const success = !!this.heal(this.modify(pokemon.maxhp, factor));
					if (!success) {
						this.add('-fail', pokemon, 'heal');
						return this.NOT_FAIL;
					}
					return success;
				};
				if (pokemon.hasAbility('prankster')) move.pranksterBoosted = false;
				if (['grasswhistle', 'poisonpowder', 'sleeppowder', 'stunspore'].includes(move.id)) move.accuracy = 85;
				if (move.id === 'magicpowder') move.status = toID('slp');
				if (move.id === 'strengthsap') move.onHit = function (t, s, m) {
					if (t.boosts.atk === -6) return false;
					const atk = t.getStat('atk', false, true);
					const success = this.boost({atk: -1, spa: -1}, t, s, null, false, true);
					return !!(this.heal(atk, s, t) || success);
				};
			},
			onHit(target, source, move) {
				if (move.id === 'forestscurse') target.addVolatile('curse');
			},
			onAfterMove(source, target, move) {
				if (move.id === 'purify') this.field.setBattlefield('forestfield');
			},
			onResidualOrder: 5,
			onResidualSubOrder: 2,
			onResidual(pokemon) {
				if (!pokemon.hp) return;
				if (pokemon.isGrounded() && !pokemon.isSemiInvulnerable() && pokemon.hasType('Grass')) {
					this.hint('The woods healed the grass Pokemon on the field.')
					this.heal(pokemon.baseMaxhp / 16, pokemon, pokemon);
				} else {
					this.debug(`Pokemon semi-invuln or not grounded; Bewitched Woods Field skipped`);
				}
				if (pokemon.status === 'slp' || pokemon.hasAbility('comatose')) {
					this.hint(`${pokemon.name}'s dream is corrupted by the evil in the woods!`)
					this.damage(pokemon.baseMaxhp / 16, pokemon, pokemon);
				}
				if (pokemon.hasAbility('naturalcure')) pokemon.cureStatus();
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Bewitched Woods Field');
			},
		},
		target: "all",
		type: "Fairy",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	deuxfinalisfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Deux Finalis Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'deuxfinalisfield',
		condition: {
			seed: {
				item: 'magicalseed',
				onUseItem(item, pokemon) {
					this.boost({def: 1, spd: 1, spe: 1});
					if (!pokemon.hasAbility(['goodasgold', 'soundproof'])) pokemon.addVolatile('perishsong');
				},
			},
			fieldItems: {
				souldew: {
					onEffectiveness(typeMod, target, type, move) {
						if (!target || !['Latios', 'Latias'].includes(target.species.baseSpecies)) return;
						if (['Dark', 'Ghost'].includes(move.type)) return type === target.getTypes()[0] ? -1 : 0;
					},
					onBasePower(basePower, source, target, move) {
						if (!['Latios', 'Latias'].includes(source.species.baseSpecies)) return;
						if (['Dragon', 'Psychic'].includes(move.type)) return this.chainModify([4915, 4096]);
						if (move.type === 'Dark') return this.chainModify(1.5);
					},
				},
			},
			fieldAbilities: {
				marvelscale: {
					onModifyDef(def, pokemon) {
						return this.chainModify(1.5);
					},
				},
				perishbody: {
					onDamagingHit(damage, target, source, move) {
						if (!this.checkMoveMakesContact(move, source, target)) return;

						source.trySetStatus('ptr', target);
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
				beadsofruin: {
					onAnyModifySpD(spd, target, source, move) {
						if (target.isAlly(this.effectState.target)) return;
						return BaseAbilities.beadsofruin.onAnyModifySpD!.call(this, spd, target, source, move);
					},
				},
				swordofruin: {
					onAnyModifyDef(def, target, source, move) {
						if (target.isAlly(this.effectState.target)) return;
						return BaseAbilities.swordofruin.onAnyModifyDef!.call(this, def, target, source, move);
					},
				},
				tabletsofruin: {
					onAnyModifyAtk(atk, source, target, move) {
						if (source.isAlly(this.effectState.target)) return;
						return BaseAbilities.tabletsofruin.onAnyModifyAtk!.call(this, atk, source, target, move);
					},
				},
				vesselofruin: {
					onAnyModifySpA(spa, source, target, move) {
						if (source.isAlly(this.effectState.target)) return;
						return BaseAbilities.vesselofruin.onAnyModifySpA!.call(this, spa, source, target, move);
					},
				},
				aurabreak: {
					onAnyTryPrimaryHit(target, source, move) {
						if (!source.isAlly(this.effectState.target)) return;
						return BaseAbilities.aurabreak.onAnyTryPrimaryHit!.call(this, target, source, move);
					},
				},
				darkaura: {
					onAnyBasePower(basePower, source, target, move) {
						if (!source.isAlly(this.effectState.target)) return;
						return BaseAbilities.darkaura.onAnyBasePower!.call(this, basePower, source, target, move);
					},
				},
				fairyaura: {
					onAnyBasePower(basePower, source, target, move) {
						if (!source.isAlly(this.effectState.target)) return;
						return BaseAbilities.fairyaura.onAnyBasePower!.call(this, basePower, source, target, move);
					},
				},
				powerspot: {
					onAllyBasePower(basePower, attacker, defender, move) {
						if (attacker !== this.effectState.target) {
							this.debug('Power Spot boost');
							return this.chainModify(1.5);
						}
					},
				},
				souleater: {
					onResidual(pokemon) {
						this.heal(pokemon.baseMaxhp / 16);
					},
				},
			},
			statusShields: ['obstruct'],
			amuletBlocksCrit: true,
			fieldType: 'Normal',
			naturePower: 'Smelling Salts',
			secretPower: {chance: 30, status: 'ptr'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source) {
				return source?.hasItem('amplifieldrock') ? 8 : 5;
			},
			onBasePower(basePower, source, target, move) {
				if (['Dark', 'Dragon'].includes(move.type) || (move.type === 'Normal' && target.species.id !== 'yveltalsalt') ||
					(move.type === 'Rock' && target.hasType(['Steel', 'Water'])) || (move.type === 'Water' && target.hp * 2 <= target.maxhp) ||
					(move.type === 'Fairy' && move.category === 'Special')) this.chainModify(1.5);
				if (['doomdesire', 'lightofruin', 'oblivionwing', 'saltcure'].includes(move.id)) this.chainModify(2);
				if (['ancientpower', 'bitterblade', 'bittermalice', 'coldtruth', 'diamondstorm', 'dynamaxcannon', 'eternabeam',
					'flashcannon', 'hydrovortex', 'hyperspacefury', 'hyperspacehole', 'judgment', 'lusterpurge', 'multipulse', 'phantomforce',
					'roaroftime', 'shadowball', 'shadowclaw', 'shadowforce', 'shadowsneak', 'spacialrend', 'technoblast', 'terastarstorm'].includes(move.id)) this.chainModify(1.5);
				if (['brine', 'darkpulse', 'nightdaze', 'radiantclaw'].includes(move.id)) this.chainModify(1.2);
				if (move.id === 'brine' && target.hp * 2 > target.maxhp) this.chainModify(2);
				if (move.id === 'smellingsalts' && target.status !== 'par') this.chainModify(2);
				if (target.status === 'ptr' && source.hasAbility('beadsofruin')) this.chainModify(1.3);
			},
			onEffectiveness(typeMod, target, type, move) {
				if (move.type === 'Ghost' && type === 'Rock') return -1;
				if (move.type === 'Fairy') return 0;
			},
			onModifyDef(def, pokemon, source) {
				if (!this.field.isWeather(['raindance', 'primordialsea']) && !this.getAllActive().some(p => p.hasAbility('damp')) &&
					!source?.hasAbility(['beadsofruin', 'swordofruin']) &&
					(pokemon.hasType(['Dark', 'Dragon', 'Normal']) || pokemon.hasAbility(['aurabreak', 'darkaura', 'fairyaura', 'purifyingsalt']))) {
					this.chainModify(1.3);
				}
				if (source?.status === 'ptr' && pokemon.hasAbility('vesselofruin')) this.chainModify(1.3);
			},
			onModifySpD(spd, pokemon, source) {
				if (!this.field.isWeather(['raindance', 'primordialsea']) && !this.getAllActive().some(p => p.hasAbility('damp')) &&
					!source?.hasAbility(['beadsofruin', 'swordofruin']) &&
					(pokemon.hasType(['Dark', 'Dragon', 'Normal']) || pokemon.hasAbility(['aurabreak', 'darkaura', 'fairyaura', 'purifyingsalt']))) {
					this.chainModify(1.3);
				}
				if (source?.status === 'ptr' && pokemon.hasAbility('tabletsofruin')) this.chainModify(1.3);
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'clangoroussoul') move.onTry = function (source) {
					if (source.hp <= (source.maxhp * 25 / 100) || source.maxhp === 1) return false;
				};
				if (move.id === 'clangoroussoul') move.onHit = function (pokemon) {
					this.directDamage(pokemon.maxhp * 25 / 100);
				};
				if (move.id === 'arenitewall') move.onTry = undefined;
				if (pokemon.hasAbility('darkaura')) move.accuracy = true;
				else if (['darkvoid', 'diamondstorm', 'nightdaze', 'ruination', 'scaleshot'].includes(move.id)) move.accuracy = 100;
				if (move.id === 'glare') move.status = toID('ptr');
				if (move.id === 'clangingscales') delete move.self;
				if (move.id === 'scaleshot' && move.self?.boosts) delete move.self.boosts.def;
				if (target && ['judgment', 'multipulse', 'multiattack', 'technoblast'].includes(move.id)) {
					ModMoves.photongeyser.onModifyMove!.call(this, move, pokemon, target);
				}
				if (move.id === 'purify') move.onHit = function (target, source) {
					const cured = target.cureStatus();
					const healed = this.heal(source.maxhp / 2, source);
					if (cured) this.boost({def: 1, spd: 1}, source);
					return !!(cured || healed);
				};
			},
			onChargeMove(pokemon, target, move) {
				if (['phantomforce', 'shadowforce'].includes(move.id)) return false;
			},
			onDamage(damage, target, source, effect) {
				if (effect.id === 'saltcure' && effect.effectType !== 'Move') return target.baseMaxhp / 4;
			},
			onDamagingHit(damage, target, source, move) {
				if (source.hasAbility('swordofruin') || ['bitterblade', 'bittermalice', 'freezingglare', 'oblivionwing', 'ruination'].includes(move.id)) {
					target.trySetStatus('ptr', source, move);
				}
				if (source.hasAbility('darkaura') || (source.species.id === 'pangoro' && source.hasItem('goldenapple'))) this.heal(damage / 3, source, target, 'drain');
			},
			onModifyCritRatio(ratio, source) {
				if (source.volatiles['dragoncheer']) return ratio + 1;
			},
			onAfterMove(source, target, move) {
				if (move.id === 'luckychant' && source.moveThisTurnResult) source.side.addSideCondition('mist', source, move);
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility('rattled')) this.boost({spe: 1}, pokemon);
				if (pokemon.hasAbility(['unnerve', 'pressure'])) {
					for (const foe of pokemon.adjacentFoes()) this.boost(pokemon.hasAbility('pressure') ? {def: -1, spd: -1} : {spe: -1}, foe, pokemon);
				}
				if (pokemon.hasAbility('neutralizinggas')) {
					this.add('-clearallboost');
					for (const target of this.getAllActive()) target.clearBoosts();
				}
			},
			onTryBoost(boost, target, source, effect) {
				if (effect?.id === 'soulheart' && boost.spa) boost.atk = 1;
				if (['chillingneigh', 'grimneigh', 'asoneglastrier', 'asonespectrier'].includes(effect?.id)) {
					if (boost.atk) boost.atk *= 2;
					if (boost.spa) boost.spa *= 2;
				}
			},
			onResidualOrder: 5,
			onResidual(pokemon) {
				if (pokemon.status === 'ptr' && !pokemon.alliesAndSelf().some(ally => ally.hasAbility('fairyaura'))) this.boost({spe: -1}, pokemon);
				if (pokemon.hasAbility(['gluttony', 'purifyingsalt', 'souleater'])) this.heal(pokemon.baseMaxhp / 16, pokemon);
			},
			onWeatherChange(pokemon) {
				if (this.field.isWeather('primordialsea')) this.field.setBattlefield('dimensionalfield', pokemon);
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Deux Finalis Field');
			},
		},
		target: "all",
		type: "Rock",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	chessboardfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Chess Board Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'chessboardfield',
		condition: {
			seed: {
				item: 'syntheticseed',
				onUseItem(item, pokemon) {
					this.boost({spa: 1});
					pokemon.addVolatile('magiccoat');
				},
			},
			fieldConditions: {
				trickroom: {
					durationCallback(source, effect) {
						let modifiedDuration = 5;
						if (source?.hasAbility('persistent')) {
							this.add('-activate', source, 'ability: Persistent', '[move] Trick Room');
							modifiedDuration += 2;
						}
						modifiedDuration += 3;
						return modifiedDuration;
					},
				},
			},
			fieldAbilities: {
				stancechange: {
					onModifyMove(move, attacker, defender) {
						if (attacker.species.baseSpecies !== 'Aegislash' || attacker.transformed) return;
						if (move.category === 'Status' && move.id !== 'kingsshield') return;
						const targetForme = (move.id === 'kingsshield' ? 'Aegislash' : 'Aegislash-Blade');
						if (attacker.species.name !== targetForme) {
							if (targetForme === 'Aegislash') {
								this.boost({def: 1, atk: -1})
							}
							if (targetForme === 'Aegislash-Blade') {
								this.boost({atk: 1, def: -1})
							}
							attacker.formeChange(targetForme);
						}
					},
				},
				competitive: {
					onAfterEachBoost: null,
					onBasePower(basePower, attacker, defender, move) {
						const modifier = Math.min(2, 1 + 1.25 * (1 - attacker.hp / attacker.maxhp));
						return this.chainModify(modifier);
					},
				},
			},
			statusShields: ['kingsshield', 'obstruct'],
			restoreOnResume: true,
			fieldType: 'Psychic',
			naturePower: 'Ancient Power',
			secretPower: {chance: 30, boosts: {def: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (['kowtowcleave', 'thunderclap', 'upperhand'].includes(move.id)) this.chainModify(1.5);
				if (['ancientpower', 'continentalcrush', 'psychic', 'secretpower', 'shatteredpsyche', 'strength'].includes(move.id)) {
					this.hint("The chess piece slammed forward!")
					this.chainModify(1.5);
				}
				if (move.id === 'barrage') {
					this.hint("The chess piece slammed forward!")
					this.chainModify(2);
				}
				const chessMove = ['ancientpower', 'barrage', 'continentalcrush', 'psychic', 'secretpower', 'shatteredpsyche', 'strength'].includes(move.id);
				if (chessMove && ['adaptability', 'anticipation', 'synchronize', 'telepathy'].includes(target.ability)) {
					this.chainModify(0.5);
				}
				if (chessMove && (['defeatist', 'klutz', 'oblivious', 'simple', 'unaware'].includes(target.ability) || target.volatiles['confusion'])) {
					this.chainModify(2);
				}
				if (source.hasAbility(['gorillatactics', 'reckless'])) {
					this.chainModify(1.2);
				}
				if (source.illusion) {
					this.chainModify(1.2);
				}
				if (source.hasAbility('queenlymajesty') && source.speciesState.piece !== 'queen') {
					this.hint("The Queen is dominating the board!")
					this.chainModify(1.5);
				}
				if (['fakeout', 'feint', 'feintattack', 'firstimpression', 'shadowsneak', 'smartstrike', 'suckerpunch'].includes(move.id)) {
					this.hint("En passant!")
					this.chainModify(1.5);
				}
				if (source.speciesState.piece && source.speciesState.piece === 'knight' && target.speciesState.piece === 'queen') {
					this.chainModify(3);
				}
				if (source.speciesState.piece === 'queen') {
					this.chainModify(1.5);
				}
			},
			onModifyCritRatio(critRatio, source, target, move) {
				if (target.hasAbility(['gorillatactics', 'reckless'])) critRatio++;
				if (source.hasAbility('merciless') && target.hp < target.maxhp * 0.8) critRatio++;
				if (target.lastMove && ['outrage', 'ragingfury', 'thrash', 'stompingtantrum'].includes(target.lastMove.id)) critRatio++;
				return critRatio;
			},
			onModifyMove(move, pokemon, target) {
				if (['ancientpower', 'barrage', 'continentalcrush', 'psychic', 'secretpower', 'shatteredpsyche', 'strength'].includes(move.id)) move.fieldType = 'Rock';
				if (move.id === 'allyswitch') move.onHit = function (pokemon, source, move) {
					const position = pokemon.position;
					const swap = BaseMoves.allyswitch.onHit;
					if (typeof swap !== 'function') return;
					const result = swap.call(this, pokemon, source, move);
					if (position !== pokemon.position) {
						this.boost({def: 1, spd: 1}, pokemon);
						this.boost({atk: 1, spa: 1}, pokemon.side.active[position]);
					}
					return result;
				};
				if (move.id === 'poltergeist' && !target?.item) {
					move.onTry = undefined;
					move.onTryHit = undefined;
				}
				if (move.id === 'calmmind') move.boosts = {spa: 2, spd: 2};
				if (move.id === 'falsesurrender') move.volatileStatus = 'taunt';
				if (move.id === 'nastyplot') move.boosts = {spa: 3};
				if (move.id === 'noretreat') move.boosts = {atk: 2, spa: 2, spe: 2, def: -1, spd: -1};
			},
			onHitProtect(source, target, move) {
				if (move.id === 'kowtowcleave') {
					target.getMoveHitData(move).bypassProtect = true;
					return false;
				}
			},
			onTryHit(target, source, move) {
				if (move.ohko && target.speciesState.piece === 'pawn') {
					this.add('-immune', target);
					return null;
				}
			},
			onDamagePriority: -40,
			onDamage(damage, target, source, effect) {
				if (target.hp === target.maxhp && damage >= target.hp && effect && effect.effectType === 'Move' && target.speciesState.piece && target.speciesState.piece === 'pawn') {
					return target.hp - 1;
				}
			},
			onSwitchIn(pokemon) {
				switch (pokemon.speciesState.piece) {
				case "pawn":
					this.hint(`${pokemon.name} became a Pawn and stormed up the board!`)
					break;
				case "rook":
					this.hint(`${pokemon.name} became a Rook and took the open file!`)
					break;
				case "bishop":
					this.hint(`${pokemon.name} became a Bishop and took the diagonal!`)
					break;
				case "knight":
					this.hint(`${pokemon.name} became a Knight and readied its position!`)
					break;
				case "queen":
					this.hint(`${pokemon.name} became a Queen and was placed on the center of the board!`)
					break;
				case "king":
					this.hint(`${pokemon.name} became a King and exposed itself!`)
					break;
				}
				if (pokemon.hasAbility(['stall', 'stancechange'])) this.boost({def: 1});
				if (pokemon.speciesState.piece && pokemon.speciesState.piece === 'rook') this.boost({def: 1, spd: 1});
				if (pokemon.speciesState.piece && pokemon.speciesState.piece === 'bishop') this.boost({atk: 1, spa: 1});
				if (pokemon.speciesState.piece && pokemon.speciesState.piece === 'queen') this.boost({def: 1, spd: 1});
			},
			onTryMove(source, target, move) {
				if (source.hasAbility('klutz') && ['ancientpower', 'barrage', 'continentalcrush', 'psychic', 'secretpower', 'shatteredpsyche', 'strength'].includes(move.id)) {
					this.add('-fail', source,);
					this.attrLastMove('[still]');
					this.hint(`It was too much of a klutz to move the chess piece!`)
					return null;
				}
			},
			onModifyPriority(priority, pokemon, target, move) {
				if (pokemon.speciesState.piece && pokemon.speciesState.piece === 'king') {
					return priority + 1;
				}
			},
			onFieldStart() {
				for (const side of this.sides) {
					const pawns = side.pokemon.filter(pokemon => pokemon.hp).slice(0, side.active.length);
					const pieces = side.pokemon.slice(0, -1).filter(pokemon => !pawns.includes(pokemon));
					const king = pieces.find(pokemon => pokemon.hasAbility('supremeoverlord')) || pieces.find(pokemon => pokemon.hasItem('kingsrock')) ||
						pieces.sort((a, b) => a.maxhp - b.maxhp)[0];
					for (const pokemon of side.pokemon) {
						const stat = pokemon.getBestStat(true, true);
						if (pokemon === side.pokemon[side.pokemon.length - 1]) pokemon.speciesState.piece = 'queen';
						else if (pawns.includes(pokemon)) pokemon.speciesState.piece = 'pawn';
						else if (pokemon === king) pokemon.speciesState.piece = 'king';
						else if (stat === 'spe') pokemon.speciesState.piece = 'knight';
						else if (stat === 'def' || stat === 'spd') pokemon.speciesState.piece = 'rook';
						else pokemon.speciesState.piece = 'bishop';
					}
				}
			},
			onTryBoost(boost, target, source, effect) {
				if (effect?.id === 'kingsshield' && boost.atk) { boost.spa = -1; }
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				for (const pokemon of this.getAllPokemon()) delete pokemon.speciesState.piece;
				this.add('-fieldend', 'move: Chess Board Field');
			},
		},
		target: "all",
		type: "Psychic",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	bigtoparenafield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Big Top Arena Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'bigtoparenafield',
		condition: {
			seed: {
				item: 'syntheticseed',
				onUseItem(item, pokemon) {
					this.boost({atk: 1});
					pokemon.addVolatile('helpinghand');
				},
			},
			fieldConditions: {
				lunardance: {
					onSwap(target, source) {
						BaseMoves.lunardance.condition!.onSwap!.call(this, target, source);
						if (target.fainted) return;
						const boosts = {atk: 1, def: 1, spa: 1, spd: 1, spe: 1};
						this.boost(boosts, target);
						target.side.removeSlotCondition(target, 'lunardance');
					},
				},
				encore: {
					durationCallback(source, effect) {
						return 6;
					},
				},
				snowscape: {
					durationCallback(source, target, effect) {
						if (source?.hasItem('icyrock') || (effect?.id === 'chillyreception')) {
							return 8;
						}
						return 5;
					},
				},
			},
			fieldAbilities: {
				costar: {
					onStart(pokemon) {
						BaseAbilities.costar.onStart!.call(this, pokemon);
						if (pokemon.allies().length) this.boost({atk: 1, spa: 1}, pokemon);
					},
				},
				punkrock: {
					onBasePower(basePower, attacker, defender, move) {
						if (move.flags['sound']) {
							this.debug('Punk Rock boost');
							return this.chainModify(1.5);
						}
					},
				},
				junglebeat: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.flags.sound) return this.chainModify(1.5);
					},
				},
			},
			fieldType: 'Fighting',
			naturePower: 'Acrobatics',
			secretPower: {chance: 30, boosts: {spd: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (['behemothbash', 'blazekick', 'bodyslam', 'bounce', 'brutalswing', 'bulldoze', 'continentalcrush',
					'crabhammer', 'doubleironbash', 'dragonhammer', 'dragonrush', 'dualchop', 'earthquake', 'gigaimpact',
					'gigatonhammer', 'glaiverush', 'gravapple', 'hardpress', 'headlongrush', 'heatcrash', 'heavyslam',
					'highhorsepower', 'icehammer', 'iciclecrash', 'irontail', 'ivycudgel', 'magnitude', 'meteormash',
					'mightycleave', 'pound', 'skydrop', 'slam', 'smackdown', 'stomp', 'stompingtantrum', 'strength',
					'supercellslam', 'temperflare', 'woodhammer'].includes(move.id) || (move.type === 'Fighting' && move.category === 'Physical')) {
					this.hint("WHAMMO!")
					let roll = this.random(14);
					if (source.hasAbility(['guts', 'hugepower', 'purepower', 'sheerforce'])) roll = roll < 8 ? 13 : 14;
					roll = this.clampIntRange(roll + source.boosts.atk, 0, 14);
					this.chainModify([0.5, 0.5, 1, 1, 1, 1, 1, 1, 1.5, 1.5, 1.5, 1.5, 2, 2, 3][roll]);
				}
				if (['payday', 'makeitrain'].includes(move.id)) {
					this.hint('And a little extra for you, darling!')
					this.chainModify(1.5)
				}
				if (['acrobatics', 'fly'].includes(move.id)) {
					this.hint('An extravagant aerial finish!')
					this.chainModify(1.5)
				}
				if (['firelash', 'powerwhip', 'vinewhip'].includes(move.id)) {
					this.hint('Back, foul beast!')
					this.chainModify(1.5)
				}
				if (['aquastep', 'flowertrick', 'fierydance', 'petaldance', 'revelationdance'].includes(move.id)) {
					this.hint('What grace!')
					this.chainModify(1.5)
				}
				if (move.id === 'firstimpression') {
					this.hint('And what an entrance it is!')
					this.chainModify(1.5)
				}
				if (move.id === 'drumbeating' || move.flags.sound) {
					this.hint('Loud and clear!')
					this.chainModify(1.5)
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'clangoroussoul') move.onTry = function (source) {
					if (source.hp <= (source.maxhp * 50 / 100) || source.maxhp === 1) return false;
				};
				if (move.id === 'clangoroussoul') move.onHit = function (pokemon) {
					this.directDamage(pokemon.maxhp * 50 / 100);
				};
				if (move.id === 'acrobatics') move.basePowerCallback = (pokemon, target, move) => move.basePower * 2;
				if (move.id === 'noretreat') move.boosts = {atk: 2, def: -1, spa: 2, spd: -1, spe: 2};
				if (move.id === 'teeterdance') move.boosts = {def: -1};
				if (move.id === 'aquabatics') move.boosts = {spa: 2, spe: 2};
				if (move.id === 'bellydrum') move.boosts = {def: 1, spd: 1};
				if (move.id === 'clangoroussoul') move.boosts = {atk: 2, def: 2, spa: 2, spd: 2, spe: 2}
				if (move.id === 'dragondance') move.boosts = {atk: 2, spe: 2};
				if (move.id === 'featherdance') move.boosts = {atk: -3};
				if (move.id === 'swordsdance') move.boosts = {atk: 3};
				if (move.id === 'quiverdance') move.boosts = {spa: 2, spd: 2, spe: 2};
				if (move.id === 'victorydance') move.boosts = {atk: 2, def: 2, spe: 2};
				if (move.id === 'sing') move.accuracy = 100;
				if (move.id === 'spotlight') {
					move.boosts = {atk: 1, spa: 1};
					move.self = { boosts: { atk: 1, spa: 1 } };
				}
			},
			onSwitchIn(pokemon) {
				if (pokemon.species.id === 'palafinhero' && pokemon.hasAbility('zerotohero')) pokemon.addVolatile('helpinghand');
			},
			onAfterMove(source, target, move) {
				if (move.flags.dance && !move.isExternal && source.hasAbility('dancer')) this.boost({spa: 1, spe: 1}, source);
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Big Top Arena Field');
			},
		},
		target: "all",
		type: "Fighting",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	factoryfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Factory Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'factoryfield',
		condition: {
			seed: {
				item: 'syntheticseed',
				onUseItem(item, pokemon) {
					this.boost({spa: 1});
					pokemon.addVolatile('laserfocus');
				},
			},
			fieldMoves: {
				dive: {
					onTryMove(attacker, defender, move) {
						if (attacker.removeVolatile(move.id)) {
							return;
						}
						if (attacker.hasAbility('gulpmissile') && attacker.species.name === 'Cramorant' && !attacker.transformed) {
							attacker.formeChange('cramorantgorging', move);
						}
						this.add('-prepare', attacker, move.name);
						if (!this.runEvent('ChargeMove', attacker, defender, move)) {
							return;
						}
						attacker.addVolatile('twoturnmove', defender);
						return null;
					},
				},
			},
			fieldItems: {
				dusknoircrest: {
					onBasePower(basePower, pokemon) {
						if (pokemon.species.id === 'dusknoir' && basePower <= 80) return this.chainModify(1.5);
					},
				},
			},
			fieldConditions: {
				magnetrise: {
					durationCallback(target, source, effect) {
						return 8;
					},
				},
			},
			fieldAbilities: {
				galvanize: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.typeChangerBoosted === this.effect) return this.chainModify(1.5);
					},
				},
				gulpmissile: {
					onSourceTryPrimaryHit(target, source, effect) {
						if (effect?.id === 'surf' && source.hasAbility('gulpmissile') && source.species.name === 'Cramorant') {
							source.formeChange('cramorantgorging', effect);
						}
					},
				},
				download: {
					onStart(pokemon) {
						let totaldef = 0;
						let totalspd = 0;
						const boostAmount = 2
						for (const target of pokemon.foes()) {
							totaldef += target.getStat('def', false, true);
							totalspd += target.getStat('spd', false, true);
						}
						if (totaldef && totaldef >= totalspd) {
							this.boost({ spa: boostAmount });
						} else if (totalspd) {
							this.boost({ atk: boostAmount });
						}
					},
				},
				motordrive: {
					onTryHit(target, source, move) {
						if (target !== source && move.type === 'Electric') {
							const boostAmount = 2;
							if (!this.boost({ spe: boostAmount })) {
								this.add('-immune', target, '[from] ability: Motor Drive');
							}
							return null;
						}
					},
				},
				steelworker: {
					onModifyAtk(atk, attacker, defender, move) {
							const boostAmount = 2 ;
						if (move.type === 'Steel') {
							this.debug('Steelworker boost');
							return this.chainModify(boostAmount);
						}
					},
					onModifySpA(atk, attacker, defender, move) {
							const boostAmount = 2 ;
						if (move.type === 'Steel') {
							this.debug('Steelworker boost');
							return this.chainModify(boostAmount);
						}
					},
				},
				technician: {
					onBasePower(basePower) {
						if (this.modify(basePower, this.event.modifier) <= 80) return this.chainModify(1.5);
					},
				},
				defragment: {
					onStart(pokemon) {
						let atk = 0;
						let spa = 0;
						for (const foe of pokemon.foes()) {
							atk += foe.getStat('atk', false, true);
							spa += foe.getStat('spa', false, true);
						}
						const amount = 2;
						this.boost(spa > atk ? {spd: amount} : {def: amount}, pokemon);
					},
				},
			},
			fieldType: 'Steel',
			naturePower: 'Gear Grind',
			secretPower: {chance: 30, boosts: {atk: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (['aurawheel', 'bulldoze', 'discharge', 'earthquake', 'explosion', 'fissure', 'gigavolthavoc', 'lightthatburnsthesky', 'magnitude', 'overdrive', 'selfdestruct', 'tectonicrage'].includes(move.id) ||
					(move.id === 'superumdmove' && move.category === 'Physical')) this.chainModify(1.3);
				if (move.type === 'Electric') {
					this.hint('The attack took energy from the field!')
					this.chainModify(1.2)
				}
				if (['doubleironbash', 'flashcannon', 'geargrind', 'gyroball', 'magnetbomb'].includes(move.id)) {
					this.hint('ATTACK SEQUENCE INITIATE!')
					this.chainModify(2)
				}
				if (['spinout', 'steamroller', 'superumdmove', 'technoblast'].includes(move.id)) {
					this.hint('ATTACK SEQUENCE UPDATE!')
					this.chainModify(1.5)
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'autotomize') move.boosts = {spe: 3};
				if (move.id === 'irondefense') move.boosts = {def: 3};
				if (move.id === 'metalsound') move.boosts = {spd: -3};
				if (move.id === 'shiftgear') move.boosts = {atk: 2, spe: 2};
				if (move.id === 'gearup') move.onHitSide = function (side, source, move) {
					const targets = side.allies().filter(target => (
					target.hasAbility(['plus', 'minus']) &&
					(!target.volatiles['maxguard'] || this.runEvent('TryHit', target, source, move))
					));
					if (!targets.length) return false;
					let didSomething = false;
					for (const target of targets) {
						didSomething = this.boost({ atk: 2, spa: 2 }, target, source, move, false, true) || didSomething;
					}
					return didSomething;
				}
			},
			onDamage(damage, target, source, effect) {
				if (source === target && effect.id === 'steelbeam') return Math.round(target.maxhp / 4);
			},
			onAfterMove(source, target, move) {
				if (['bulldoze', 'fissure', 'earthquake', 'explosion', 'magnitude', 'selfdestruct', 'tectonicrage'].includes(move.id) ||
					(move.id === 'superumdmove' && move.category === 'Physical')) {
					this.hint('The field was broken!');
					this.field.setBattlefield('shortcircuitfield');
				}
				if (move.id === 'lightthatburnsthesky') {
					this.hint('All the light was consumed!');
					this.field.setBattlefield('shortcircuitfield');
				}
				if (['aurawheel', 'discharge', 'gigavolthavoc', 'iondeluge', 'overdrive'].includes(move.id)) {
					this.hint('The field shorted out!');
					this.field.setBattlefield('shortcircuitfield');
				}
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility('heavymetal')) {
					this.hint(`${pokemon.name}'s heavy body is sturdy and unmoving!`);
					this.boost({def: 1, spe: -1}, pokemon);
				}
				if (pokemon.hasAbility('lightmetal')) {
					this.hint(`${pokemon.name}'s light body makes it nimble!`);
					this.boost({spe: 1}, pokemon);
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Factory Field');
			},
		},
		target: "all",
		type: "Steel",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	shortcircuitfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Short-Circuit Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'shortcircuitfield',
		condition: {
			seed: {
				item: 'syntheticseed',
				onUseItem(item, pokemon) {
					this.boost({spd: 1});
					if (pokemon.addVolatile('magnetrise')) pokemon.volatiles['magnetrise'].duration = 5;
				},
			},
			fieldMoves: {
				dive: {
					onTryMove(attacker, defender, move) {
						if (attacker.removeVolatile(move.id)) {
							return;
						}
						if (attacker.hasAbility('gulpmissile') && attacker.species.name === 'Cramorant' && !attacker.transformed) {
							attacker.formeChange('cramorantgorging', move);
						}
						this.add('-prepare', attacker, move.name);
						if (!this.runEvent('ChargeMove', attacker, defender, move)) {
							return;
						}
						attacker.addVolatile('twoturnmove', defender);
						return null;
					},
				},
			},
			fieldConditions: {
				magnetrise: {
					durationCallback(target, source, effect) {
						return 8;
					},
				},
			},
			fieldAbilities: {
				lightningrod: {
					onTryHit(target, source, move) {
						if (target === source || move.type !== 'Electric') return;
						const state = this.field.battlefieldState;
						const spa = this.field.isTerrain('electricterrain') ? 3 : [1, 2, 0, 1, 3][state.electricModifierIndex];
						state.electricModifierIndex = (state.electricModifierIndex + 1) % 5;
						if (!spa || !this.boost({spa}, target)) this.add('-immune', target, '[from] ability: Lightning Rod');
						return null;
					},
				},
				motordrive: {
					onTryHit(target, source, move) {
						if (target === source || move.type !== 'Electric') return;
						const state = this.field.battlefieldState;
						const spe = this.field.isTerrain('electricterrain') ? 3 : [1, 2, 0, 1, 3][state.electricModifierIndex];
						state.electricModifierIndex = (state.electricModifierIndex + 1) % 5;
						if (!spe || !this.boost({spe}, target)) this.add('-immune', target, '[from] ability: Motor Drive');
						return null;
					},
				},
				voltabsorb: {
					onTryHit(target, source, move) {
						if (target === source || move.type !== 'Electric') return;
						const state = this.field.battlefieldState;
						const mult = this.field.isTerrain('electricterrain') ? 2 : [0.8, 1.5, 0.5, 1.2, 2][state.electricModifierIndex];
						state.electricModifierIndex = (state.electricModifierIndex + 1) % 5;
						if (!this.heal(target.baseMaxhp * mult / 4, target)) this.add('-immune', target, '[from] ability: Volt Absorb');
						return null;
					},
				},
				galvanize: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.typeChangerBoosted === this.effect) return this.chainModify(2);
					},
				},
				plus: {
					onModifySpA(spa, pokemon) {
						return this.chainModify(1.5);
					},
				},
				minus: {
					onModifySpA(spa, pokemon) {
						return this.chainModify(1.5);
					},
				},
				gulpmissile: {
					onSourceTryPrimaryHit(target, source, effect) {
						if (effect?.id === 'surf' && source.hasAbility('gulpmissile') && source.species.name === 'Cramorant') {
							source.formeChange('cramorantgorging', effect);
						}
					},
				},
				static: {
					onDamagingHit(damage, target, source, move) {
						if (this.checkMoveMakesContact(move, source, target)) {
							if (this.randomChance(6, 10)) {
								source.trySetStatus('par', target);
							}
						}
					},
				},
				surgesurfer: {
					onModifySpe(spe) {
						return this.chainModify(2);
					},
				},
				download: {
					onStart(pokemon) {
						let totaldef = 0;
						let totalspd = 0;
						const boostAmount = 1
						for (const target of pokemon.foes()) {
							totaldef += target.getStat('def', false, true);
							totalspd += target.getStat('spd', false, true);
						}
						this.boost({ atk: 1, spa: 1 });
					},
				},
			},
			fieldType: 'Electric',
			naturePower: 'Discharge',
			secretPower: {chance: 30, status: 'par'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.id === 'luminacrash') this.chainModify(1.5);
				let electricModifier = [0.8, 1.5, 0.5, 1.2, 2];
				let electricModifierMessage = ['Bzzt.', 'Bzzapp!', 'Bzt...', 'Bzap!', 'BZZZAPP!'];
				if (move.type === 'Electric') {
					this.hint(electricModifierMessage[this.field.battlefieldState.electricModifierIndex])
					this.chainModify(this.field.isTerrain('electricterrain')? 2 : electricModifier[this.field.battlefieldState.electricModifierIndex]);
				}
				if (move.id === 'steelbeam') {
					this.chainModify([10, 6]);
				}
				if (['geargrind', 'gyroball', 'hydrovortex', 'magnetbomb', 'muddywater', 'surf', 'flashcannon'].includes(move.id)) {
					this.hint('The attack picked up electricity!');
					this.chainModify(1.5)
				}
				if (move.id === 'superumdmove') {
					this.hint('CHARGING UP');
					this.chainModify(1.5);
				}
				if (move.id === 'dazzlinggleam') {
					this.hint('Blinding!');
					this.chainModify(1.5);
				}
				if (['darkpulse', 'nightdaze', 'nightslash', 'phantomforce', 'shadowball', 'shadowbone', 'shadowclaw', 'shadowforce', 'shadowpunch', 'shadowsneak'].includes(move.id)) {
					this.hint('The darkness strengthened the attack!');
					this.chainModify(1.3)
				}
				if (move.id === 'lightthatburnsthesky') {
					this.hint(`${source.name} couldn't consume much light...`);
					this.chainModify(0.5);
				}
				if (['aurawheel', 'chargebeam', 'discharge', 'gigavolthavoc', 'iondeluge', 'overdrive', 'paraboliccharge', 'wildcharge'].includes(move.id) ||
					(move.id === 'superumdmove' && move.category === 'Special')) {
					this.chainModify(1.3);
				}
			},
			onChargeMove(pokemon, target, move) {
				if (['phantomforce', 'shadowforce'].includes(move.id)) return false;
			},
			onDamage(damage, target, source, effect) {
				if (source === target && effect.id === 'steelbeam') return target.maxhp;
			},
			onModifyMove(move, pokemon, target) {
				if (['flashcannon', 'geargrind', 'gyroball', 'magnetbomb', 'muddywater', 'steelbeam', 'surf'].includes(move.id) || (move.type === 'Steel' && pokemon.hasAbility('steelworker'))) move.fieldType = 'Electric';
				if (move.id === 'flash') move.boosts = {accuracy: -2};
				if (move.id === 'metalsound') move.boosts = {spd: -3};
				if (move.id === 'zapcannon') move.accuracy = 80;
			},
			onAfterMove(source, target, move) {
				if (move.type === 'Electric' && source.moveThisTurnResult) this.field.battlefieldState.electricModifierIndex = (this.field.battlefieldState.electricModifierIndex + 1) % 5;
				if (move.id === 'tidyup' && source.moveThisTurnResult && ++this.field.battlefieldState.tidyUp >= 2) this.field.setBattlefield('factoryfield', source);
				if (['aurawheel', 'chargebeam', 'discharge', 'gigavolthavoc', 'iondeluge', 'overdrive', 'paraboliccharge', 'wildcharge'].includes(move.id) ||
					(move.id === 'superumdmove' && move.category === 'Special')) {
					this.field.setBattlefield('factoryfield')
				}
			},
			onFieldStart() {
				this.field.battlefieldState.electricModifierIndex = 0;
				this.field.battlefieldState.tidyUp = 0;
			},
			onResidualOrder: 5,
			onResidualSubOrder: 2,
			onResidual(pokemon) {
				if (pokemon.hasAbility('voltabsorb')) this.heal(pokemon.baseMaxhp / 16, pokemon, pokemon);
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Short-Circuit Field');
			},
		},
		target: "all",
		type: "Electric",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	glitchfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Glitch Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'glitchfield',
		condition: {
			seed: {
				item: 'syntheticseed',
				onUseItem(item, pokemon) {
					this.boost({def: 1, spd: 1});
					pokemon.setType('???')
					this.add('-start', pokemon, 'typechange', '???');
				},
			},
			fieldItems: {
				dousedrive: {
					onTryHit(target, source, move) {
						if (target.species.baseSpecies === 'Genesect' && target !== source && move.type === 'Water') {
							if (!this.heal(target.baseMaxhp / 4)) {
								this.add('-immune', target, '[from] item: Douse Drive');
							}
							return null;
						}
					},
				},
				chilldrive: {
					onTryHit(target, source, move) {
						if (target.species.baseSpecies === 'Genesect' && target !== source && move.type === 'Ice') {
							if (!this.heal(target.baseMaxhp / 4)) {
								this.add('-immune', target, '[from] item: Chill Drive');
							}
							return null;
						}
					},
				},
				shockdrive: {
					onTryHit(target, source, move) {
						if (target.species.baseSpecies === 'Genesect' && target !== source && move.type === 'Electric') {
							if (!this.boost({ spe: 1 })) {
								this.add('-immune', target, '[from] item: Shock Drive');
							}
							return null;
						}
					},
				},
				burndrive: {
					onTryHit(target, source, move) {
						if (target.species.baseSpecies === 'Genesect' && target !== source && move.type === 'Fire') {
							move.accuracy = true;
							if (target.itemState.flashFire) {
								this.add('-immune', target, '[from] item: Burn Drive');
							} else {
								target.itemState.flashFire = true;
								this.add('-start', target, 'ability: Flash Fire', '[from] item: Burn Drive');
							}
							return null;
						}
					},
					onModifyAtk(atk, pokemon, target, move) {
						if (pokemon.itemState.flashFire && pokemon.species.baseSpecies === 'Genesect' && move?.type === 'Fire' && !pokemon.volatiles['flashfire']) {
							return this.chainModify(1.5);
						}
					},
					onModifySpA(spa, pokemon, target, move) {
						if (pokemon.itemState.flashFire && pokemon.species.baseSpecies === 'Genesect' && move?.type === 'Fire' && !pokemon.volatiles['flashfire']) {
							return this.chainModify(1.5);
						}
					},
				},
			},
			fieldAbilities: {
				stakeout: {
					onModifySpA(spa, source, target, move) {
						if (move?.effectType === 'Move' && !target.activeTurns) return this.chainModify(2);
					},
				},

				pixilate: {
					onModifyType: null,
					onBasePower(basePower, pokemon, target, move) {
						if (move.type === 'Normal' && this.dex.moves.get(move.id).type === 'Normal') {
							return this.chainModify(this.field.isTerrain('mistyterrain') ? 1.5 : 1.2);
						}
					},
				},
				download: {
					onStart(pokemon) {
						let totaldef = 0;
						let totalspd = 0;
						const boostAmount = 1
						for (const target of pokemon.foes()) {
							totaldef += target.getStat('def', false, true);
							totalspd += target.getStat('spd', false, true);
						}
						this.boost({ atk: 1, spa: 1 });
					},
				},
				defragment: {
					onStart(pokemon) {
						this.boost({def: 1, spd: 1}, pokemon);
						return;
					},
				},
			},
			fieldSetters: {
				conversion: {
					onHit(target, source, move) {
						const type = this.dex.moves.get(target.moveSlots[0].id).type;
						if (target.hasType(type) || !target.setType(type)) return false;
						if (!this.field.getBattlefield().blocksCombinations) {
							const state = this.field.battlefieldState;
							if (target.hasItem('everstone')) delete state.conversion;
							else if (state.conversion === 'conversion2') this.field.setBattlefield('glitchfield', target, move);
							else state.conversion = move.id;
						}
						this.add('-start', target, 'typechange', type);
					},
				},
				conversion2: {
					onHit(target, source, move) {
						if (!target.lastMoveUsed) {
							return false;
						}
						const possibleTypes = [];
						const attackType = target.lastMoveUsed.type;
						for (const typeName of this.dex.types.names()) {
							if (source.hasType(typeName)) continue;
							const typeCheck = this.dex.types.get(typeName).damageTaken[attackType];
							if (typeCheck === 2 || typeCheck === 3) {
								possibleTypes.push(typeName);
							}
						}
						if (!possibleTypes.length) {
							return false;
						}
						const randomType = this.sample(possibleTypes);

						if (!source.setType(randomType)) return false;
						if (!this.field.getBattlefield().blocksCombinations) {
							const state = this.field.battlefieldState;
							if (source.hasItem('everstone')) delete state.conversion;
							else if (state.conversion === 'conversion') this.field.setBattlefield('glitchfield', source, move);
							else state.conversion = move.id;
						}
						this.add('-start', source, 'typechange', randomType);
					},
				},
			},
			specialTypes: ['Fire', 'Water', 'Grass', 'Electric', 'Psychic', 'Ice', 'Dragon', 'Dark'],
			fieldType: '???',
			naturePower: 'Metronome',
			secretPower: {chance: 30, boosts: {spe: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.type === 'Psychic') {
					this.hint('.0P pl$ nerf!-//')
					this.chainModify(1.2);
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'multiattack' && pokemon.species.baseSpecies === 'Silvally' && !pokemon.getItem().onMemory) move.type = '???';
				if (move.id === 'vorpalblade') move.onEffectiveness = (typeMod, target, type) => type === '???' ? 1 : undefined;
				if (move.id === 'rest' && move.sourceEffect === 'sleeptalk') {
					move.onTry = source => source.hp < source.maxhp && !source.hasAbility(['comatose', 'insomnia', 'vitalspirit']);
					move.onHit = function (target) {
						this.heal(target.maxhp, target);
						target.statusState.time = 3;
						target.statusState.startTime = 3;
					};
				}
				if (pokemon.hasAbility('prankster')) move.pranksterBoosted = false;
				if (move.type === 'Fairy') move.type = '???';
				const checkDefense = ['shellsidearm', 'superumdmove', 'unleashedpower', 'blindingspeed'].includes(move.id);
				if (checkDefense || ['photongeyser', 'lightthatburnsthesky', 'terablast', 'beasthunter'].includes(move.id) ||
					(move.id === 'multiattack' && pokemon.species.baseSpecies === 'Silvally' && pokemon.hasAbility('silvallycrest')) ||
					(move.id === 'terastarstorm' && pokemon.species.id === 'terapagosstellar')) {
					ModMoves.photongeyser.onModifyMove!.call(this, move, pokemon, target);
					if (['shellsidearm', 'superumdmove'].includes(move.id)) {
						if (move.category === 'Physical') move.flags.contact = 1;
						else delete move.flags.contact;
					}
					if (move.id === 'superumdmove') {
						move.secondaries = [{chance: 20, boosts: move.category === 'Physical' ? {def: -1} : {spd: -1}}];
					}
				} else if (move.category !== 'Status') {
					move.category = this.field.getBattlefield().specialTypes!.includes(move.type) ? 'Special' : 'Physical';
				}
				if (['secretsword', 'psyshock', 'psystrike', 'matrixshot'].includes(move.id)) {
					move.overrideDefensiveStat = move.category === 'Physical' ? 'spd' : 'def';
				}
				if (move.id === 'blizzard') move.accuracy = 90;
				if (move.id === 'metronome') move.onHit = function (pokemon) {
					const moves = this.dex.moves.all().filter(move => (
						(!move.isNonstandard || move.isNonstandard === 'Unobtainable') &&
						move.flags['metronome'] && move.basePower >= 70
					));
					let randomMove = '';
					if (moves.length) {
						moves.sort((a, b) => a.num - b.num);
						randomMove = this.sample(moves).id;
					}
					if (!randomMove) return false;
					this.actions.useMove(randomMove, pokemon);
				};
			},
			onTryMove(source, target, move) {
				if (['roar', 'whirlwind'].includes(move.id)){
					this.add('-fail', source, `move: ${move.name}`);
					this.hint('ERROR! MOVE NOT FOUND!')
					this.attrLastMove('[still]');
					return null;
				}
			},
			onNegateImmunity(pokemon, type) {
				if (type === 'Dragon') return false;
			},
			onTryHit(target, source, move) {
				if (move.type === 'Ghost' && target.hasType('Psychic')) {
					this.add('-immune', target);
					return null;
				}
			},
			onType(types, pokemon) {
				if (pokemon.species.baseSpecies === 'Silvally' && pokemon.hasAbility(['rkssystem', 'silvallycrest'])) return ['???'];
				if (pokemon.hasAbility('quarkdrive')) return ['???'];
			},
			onEffectiveness(typeMod, target, type, move) {
				if (move.type === 'Dragon') return 0;
				if (move.type === 'Bug' && type === 'Poison') return 1;
				if (move.type === 'Poison' && type === 'Bug') return 1;
				if (move.type === 'Ice' && type === 'Fire') return 0;
				if (['Ghost', 'Dark'].includes(move.type) && type === 'Steel') return -1;
			},
			onAfterFaint(length, target, source, effect) {
				if (effect && effect.effectType === 'Move') {
					if (source.volatiles['mustrecharge']) source.removeVolatile('mustrecharge');
				}
			},
			onModifyDefPriority: 6,
			onModifyDef(def, target, source, move) {
				if (this.activeMove && ['explosion', 'selfdestruct'].includes(this.activeMove.id)) {
					return this.chainModify(0.5)
				}
			},
			onModifySpAPriority: -100,
			onModifySpA(spa, source, target, move) {
				if (move?.id === 'glitchfield' && !target) return 4096;
				if (move?.effectType !== 'Move') return;
				const attacker = move.overrideOffensivePokemon === 'target' ? target : source;
				let boost = attacker.boosts.spd;
				if (move.ignoreOffensive || (target.hasAbility('unaware') && !this.suppressingAbility(target)) ||
					(boost < 0 && (move.ignoreNegativeOffensive || target.getMoveHitData(move).crit))) boost = 0;
				const spd = this.runEvent('ModifySpD', source, target, this.effect, attacker.calculateStat('spd', boost, 1, source));
				const modifier = this.runEvent('ModifySpA', source, null, this.effect, 4096) / 4096;
				if (this.modify(spa, modifier) >= spd) return;
				this.event.modifier /= modifier;
				return spd;
			},
			onModifySpDPriority: -100,
			onModifySpD(spd, target, source, move) {
				if (move?.effectType !== 'Move') return;
				let boost = target.boosts.spa;
				if (move.ignoreDefensive || source.hasAbility('unaware') ||
					(boost > 0 && (move.ignorePositiveDefensive || target.getMoveHitData(move).crit))) boost = 0;
				const spa = this.runEvent('ModifySpA', target, source, this.effect, target.calculateStat('spa', boost));
				return Math.max(this.finalModify(spd), spa);
			},
			onModifyCritRatio(critRatio, source, target, move) {
				if (source.baseStoredStats['spe'] > target.baseStoredStats['spe']) return critRatio + 1;
			},
			onLockMove(pokemon) {
				if (pokemon.volatiles['rage']) return 'rage';
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				for (const pokemon of this.getAllActive()) {
					if (pokemon.itemState.flashFire) {
						delete pokemon.itemState.flashFire;
						this.add('-end', pokemon, 'ability: Flash Fire', '[silent]');
					}
				}
				this.add('-fieldend', 'move: Glitch Field');
			},
		},
		target: "all",
		type: "Electric",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	mirrorarenafield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Mirror Arena Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'mirrorarenafield',
		condition: {
			seed: {
				item: 'syntheticseed',
				onUseItem(item, pokemon) {
					this.boost({evasion: 2});
				},
			},
			fieldConditions: {
				auroraveil: {
					durationCallback(target, source, effect) {
						let modifiedDuration = 5;
						if (source?.hasItem('lightclay')) {
							modifiedDuration += 3;
						}
						modifiedDuration += 3;
						return modifiedDuration;
					},
				},
				reflect: {
					durationCallback(target, source, effect) {
						let modifiedDuration = 5;
						if (source?.hasItem('lightclay')) {
							modifiedDuration += 3;
						}
						modifiedDuration += 3;
						return modifiedDuration;
					},
				},
				lightscreen: {
					durationCallback(target, source, effect) {
						let modifiedDuration = 5;
						if (source?.hasItem('lightclay')) {
							modifiedDuration += 3;
						}
						modifiedDuration += 3;
						return modifiedDuration;
					},
				},
			},
			fieldAbilities: {
				magicbounce: {
					onTryHit(target, source, move) {
						if (target === source || move.hasBounced || !move.flags['reflectable'] || target.isSemiInvulnerable()) {
							return;
						}
						const newMove = this.dex.getActiveMove(move.id);
						newMove.hasBounced = true;
						newMove.pranksterBoosted = false;
						this.boost({evasion: 1}, target)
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
						this.boost({evasion: 1})
						this.actions.useMove(newMove, this.effectState.target, { target: source });
						move.hasBounced = true;
						return null;
					},
				},
			},
			reflectMiss(pokemon, target, move) {
				if (move.ohko || move.flags.contact || move.category !== 'Special' || !['normal', 'adjacentFoe', 'any'].includes(move.target)) return false;
				if (!this.randomChance(1, 16)) return false;
				this.hint('The attack was reflected by the mirror!');
				return true;
			},
			afterMiss(pokemon, target, move) {
				if (!move.ohko && move.category === 'Physical' && move.flags.contact && !pokemon.isProtected() && !pokemon.hasAbility(['battlearmor', 'shellarmor'])) {
					this.damage(pokemon.maxhp / 4, pokemon, pokemon);
				}
			},
			fieldType: 'Steel',
			naturePower: 'Mirror Shot',
			secretPower: {chance: 30, boosts: {evasion: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (target.boosts.evasion > 0 && ['bubblebeam', 'chargebeam', 'fleurcannon', 'hyperbeam', 'icebeam', 'moongeistbeam',
					'originpulse', 'psybeam', 'solarbeam', 'triattack', 'twinbeam'].includes(move.id)) this.chainModify(2);
				if (move.id === 'mirrorshot') {
					this.hint('The mirrors strengthened the attack!');
					this.chainModify(2);
				};
				if (['aurorabeam', 'signalbeam', 'flashcannon', 'lusterpurge', 'doomdesire', 'dazzlinggleam', 'technoblast', 'prismaticlaser', 'photongeyser'].includes(move.id)) {
					this.hint('The reflected light was blinding!');
					this.chainModify(1.5);
				}
			},
			onModifyCritRatio(critRatio, source, target, move) {
				let statBoosts = 0;
				if (source.boosts.accuracy > 0) statBoosts += source.boosts.accuracy;
				if (source.boosts.evasion > 0) statBoosts += source.boosts.evasion;
				if (target.boosts.accuracy < 0) statBoosts -= target.boosts.accuracy;
				if (target.boosts.evasion < 0) statBoosts -= target.boosts.evasion;
				return critRatio + statBoosts
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'auroraveil') move.onTry = undefined;
				if (move.id === 'mirrorshot') {move.accuracy = true; move.boosts = {accuracy: -1}; delete move.secondaries;}
				if (move.id === 'flash') move.boosts = {accuracy: -2};
				if (move.id === 'doubleteam') move.boosts = {evasion: 2};
				if (['aurorabeam', 'signalbeam', 'flashcannon', 'lusterpurge', 'doomdesire', 'dazzlinggleam', 'technoblast', 'prismaticlaser', 'photongeyser'].includes(move.id)) {
					move.accuracy = true;
				}
				if (move.id === 'mirrormove') move.onTryHit = function (target, pokemon) {
					const move = target.lastMove;
					if (!move?.flags['mirror'] || move.isZ || move.isMax) {
						return false;
					}
					this.actions.useMove(move.id, pokemon, { target });
					this.boost({accuracy: 1, atk: 1, spa: 1})
					return null;
				}
			},
			onAfterMove(source, target, move) {
				if (move.id === 'mirrorcoat' && source.moveThisTurnResult) this.boost({evasion: 1, def: 1, spd: 1}, source);
				if (['earthquake', 'bulldoze', 'boomburst', 'hypervoice', 'magnitude', 'tectonicrage'].includes(move.id)) {
					this.hint('The mirror arena shattered!')
					for (const poke of this.getAllActive()) {
						this.damage(poke.maxhp / 2, poke, source)
					}
					this.field.clearBattlefield();
				}
				if (['reflect', 'lightscreen', 'auroraveil'].includes(move.id)) {
					this.boost({evasion: 1});
				}
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility('illuminate')) {
					let activated = false;
					for (const target of pokemon.adjacentFoes()) {
						if (!activated) {
							this.add('-ability', pokemon, 'Illuminate', 'boost');
							activated = true;
						}
						if (target.volatiles['substitute']) {
							this.add('-immune', target);
						} else {
							this.boost({ accuracy: -1 }, target, pokemon, null, true);
						}
					}
				};
				if (pokemon.hasAbility(['sandveil', 'snowcloak', 'illusion', 'tangledfeet', 'magicbounce', 'colorchange']) || pokemon.hasItem(['laxincense', 'brightpowder'])) this.boost({evasion: 1});
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Mirror Arena Field');
			},
		},
		target: "all",
		type: "Steel",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	flowergardenfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Flower Garden Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'flowergardenfield',
		condition: {
			seed: {
				item: 'syntheticseed',
				onUseItem(item, pokemon) {
					this.boost({spd: 1});
					pokemon.addVolatile('ingrain');
				},
			},
			fieldConditions: {
				ingrain: {
					onResidual(pokemon) {
						let denominator = (this.field.isTerrain('grassyterrain') || (this.field.battlefieldState.growth >= 2))? 8 : 16
						if (this.field.battlefieldState.growth >= 4) denominator = 4;
						this.heal(pokemon.baseMaxhp / denominator);
					},
				},
			},
			fieldAbilities: {
				flowergift: {
					onUpdate(pokemon) {
						if (!pokemon.hp || !pokemon.isActive || pokemon.transformed || pokemon.baseSpecies.baseSpecies !== 'Cherrim') return;
						const sunny = true;
						const forme = sunny ? 'Cherrim-Sunshine' : 'Cherrim';
						if (pokemon.species.name !== forme) pokemon.formeChange(forme, this.effect, false, '0', '[msg]');
					},
					onAllyModifyAtk(atk, pokemon) {
						if (this.effectState.target.baseSpecies.baseSpecies !== 'Cherrim') return;
						return this.chainModify(1.5);
					},
					onAllyModifySpD(spd, pokemon) {
						if (this.effectState.target.baseSpecies.baseSpecies !== 'Cherrim') return;
						return this.chainModify(1.5);
					},
				},
				seedsower: {
					onDamagingHit(damage, target, source, move) {
						if (this.field.battlefieldState.growth < 5) {
							this.field.battlefieldState.growth += 1;
						} else {
							this.field.setTerrain('grassyterrain', target);
						}
					},
				},
				leafguard: {
					onSetStatus(status, target, source, effect) {
						if ((target.species.id === 'leafeon' && target.hasItem('leafeoncrest')) || ['sunnyday', 'desolateland'].includes(target.effectiveWeather()) || this.field.isTerrain('grassyterrain') || (this.field.battlefieldState.growth >= 2)) {
							if ((effect as Move)?.status) {
								this.add('-immune', target, '[from] ability: Leaf Guard');
							}
							return false;
						}
					},
					onTryAddVolatile(status, target) {
						if (status.id !== 'yawn') return;
						if ((target.species.id === 'leafeon' && target.hasItem('leafeoncrest')) || ['sunnyday', 'desolateland'].includes(target.effectiveWeather()) || this.field.isTerrain('grassyterrain') || (this.field.battlefieldState.growth >= 2)) {
							this.add('-immune', target, '[from] ability: Leaf Guard');
							return null;
						}
					},
				},
				harvest: {
					onResidual(pokemon) {
						if (this.field.isWeather(['sunnyday', 'desolateland']) || (this.field.battlefieldState.growth >= 2) || this.randomChance(1, 2)) {
							if (pokemon.hp && !pokemon.item && this.dex.items.get(pokemon.lastItem).isBerry) {
								pokemon.setItem(pokemon.lastItem);
								pokemon.lastItem = '';
								this.add('-item', pokemon, pokemon.getItem(), '[from] ability: Harvest');
							}
						}
					},
				},
				overgrow: {
					onModifyAtk(atk, attacker, defender, move) {
						if (move.type === 'Grass' && (attacker.hp <= attacker.maxhp / 3 || this.field.battlefieldState.growth >= 3 ||
							(this.field.battlefieldState.growth === 2 && attacker.hp <= attacker.maxhp * 0.67))) {
							this.debug('Overgrow boost');
							let modifier = 1.5;
							if (this.field.battlefieldState.growth === 4) modifier = 1.8;
							if (this.field.battlefieldState.growth === 5) modifier = 2;
							return this.chainModify(modifier);
						}
					},
					onModifySpA(atk, attacker, defender, move) {
						if (move.type === 'Grass' && (attacker.hp <= attacker.maxhp / 3 || this.field.battlefieldState.growth >= 3 ||
							(this.field.battlefieldState.growth === 2 && attacker.hp <= attacker.maxhp * 0.67))) {
							this.debug('Overgrow boost');
							let modifier = 1.5;
							if (this.field.battlefieldState.growth === 4) modifier = 1.8;
							if (this.field.battlefieldState.growth === 5) modifier = 2;
							return this.chainModify(modifier);
						}
					},
				},
				flowerveil: {
					onAnyModifyDamage(damage, source, target, move) {
						if ((target === this.effectState.target || (target.isAlly(this.effectState.target) && target.hasType('Grass'))) && this.field.battlefieldState.growth >= 3) {
							this.hint('The Flower Veil softened the attack!');
							return this.chainModify(0.75);
						}
					},
				},
				swarm: {
					onModifyAtk(atk, attacker, defender, move) {
						if (move?.type !== 'Bug') return;
						this.debug('Swarm boost');
						let modifier = 1.5;
						if (this.field.battlefieldState.growth >= 3) modifier = 1.8;
						if (this.field.battlefieldState.growth === 5) modifier = 2;
						return this.chainModify(modifier);
					},
					onModifySpA(atk, attacker, defender, move) {
						if (move?.type !== 'Bug') return;
						this.debug('Swarm boost');
						let modifier = 1.5;
						if (this.field.battlefieldState.growth >= 3) modifier = 1.8;
						if (this.field.battlefieldState.growth === 5) modifier = 2;
						return this.chainModify(modifier);
					},
				},
				wildfire: {
					onResidual(pokemon) {
						for (const foe of pokemon.foes()) {
							if (foe.hasType('Fire')) continue;
							this.damage(foe.baseMaxhp / 6, foe, pokemon);
						}
					},
				},
			},
			bindingDivisors: {
				infestation() {
					return [6, 4, 3][this.field.battlefieldState.growth - 3];
				},
			},
			fieldType: 'Grass',
			naturePower() {
				return this.field.battlefieldState.growth === 5 ? 'Petal Blizzard' : 'Growth';
			},
			secretPower() {
				const growth = this.field.battlefieldState.growth;
				if (growth === 5) return {chance: 30, boosts: {def: 2, spd: 2, evasion: 2}};
				if (growth >= 3) return {chance: 30, boosts: {def: 1, spd: 1, evasion: 1}};
				return {chance: 30, boosts: {evasion: 1}};
			},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.id === 'cut' && this.field.battlefieldState.growth >= 2) this.chainModify(1.5);
				if (this.field.battlefieldState.growth === 2) {
					if (move.type === 'Grass') {
						this.hint("The garden's poweor boosted the attack!");
						this.chainModify(1.1);
					}
				};
				if (this.field.battlefieldState.growth === 3) {
					if (move.type === 'Grass') {
						this.hint("The budding flowers boosted the attack!");
						this.chainModify(1.3);
					}
					if (move.type === 'Fire') {
						this.hint("The nearby flowers caught flame!");
						this.chainModify(1.5);
					}
					if (move.type === 'Bug') {
						this.hint("The attack infested the garden!");
						this.chainModify(1.5);
					}
					if (['fleurcannon', 'flowertrick', 'springtidestorm', 'petalblizzard', 'petaldance'].includes(move.id)) {
						this.hint('The fresh scent of flowers boosted the attack!');
						this.chainModify(1.2);
					}
				};
				if (this.field.battlefieldState.growth === 4) {
					if (move.type === 'Grass') {
						this.hint("The blooming flowers boosted the attack!");
						this.chainModify(1.5);
					}
					if (move.type === 'Fire') {
						this.hint("The nearby flowers caught flame!");
						this.chainModify(1.5);
					}
					if (move.type === 'Bug') {
						this.hint("The attack infested the flowers!");
						this.chainModify(2);
					}
					if (['fleurcannon', 'flowertrick', 'springtidestorm', 'petalblizzard', 'petaldance'].includes(move.id)) {
						this.hint('The vibrant aroma scent of flowers boosted the attack!');
						this.chainModify(1.5);
					}
				};
				if (this.field.battlefieldState.growth === 5) {
					if (move.type === 'Grass') {
						this.hint("The thriving flowers boosted the attack!");
						this.chainModify(2);
					}
					if (move.type === 'Fire') {
						this.hint("The nearby flowers caught flame!");
						this.chainModify(1.5);
					}
					if (move.type === 'Bug') {
						this.hint("The attack infested the flowers!");
						this.chainModify(2);
					}
					if (['fleurcannon', 'flowertrick', 'springtidestorm', 'petalblizzard', 'petaldance'].includes(move.id)) {
						this.hint('The vibrant aroma scent of flowers boosted the attack!');
						this.chainModify(1.5);
					}
				};
			},
			onModifyDamage(damage, source, target, move) {
				if (target.hasType('Grass') && this.field.battlefieldState.growth === 3) {
					return this.chainModify(0.75);
				}
				if (target.hasType('Grass') && this.field.battlefieldState.growth === 4) {
					return this.chainModify(0.66);
				}
				if (target.hasType('Grass') && this.field.battlefieldState.growth === 5) {
					return this.chainModify(0.5);
				}
			},
			onAfterMove(source, target, move) {
				if (this.field.battlefieldState.growth < 5 && ['bloomdoom', 'flowershield', 'grassyterrain', 'growth', 'ingrain', 'raindance', 'rototiller', 'sunnyday', 'watersport'].includes(move.id)) {
					this.hint('The garden grew a little!')
					this.field.battlefieldState.growth = Math.min(5, this.field.battlefieldState.growth + (source.hasAbility('ripen') ? 2 : 1));
				};
				if (this.field.battlefieldState.growth >= 2 && ['breakingswipe', 'cut', 'xscissor'].includes(move.id)) {
					this.hint('The garden was cut down a bit!')
					this.field.battlefieldState.growth -= 1;
				}
				if (this.field.battlefieldState.growth >= 3 && ['burningjealousy', 'eruption', 'firepledge', 'flameburst', 'heatwave', 'infernooverdrive', 'lavaplume', 'mindblown', 'searingshot'].includes(move.id)) {
					this.hint('The garden caught fire!')
					this.field.battlefieldState.growth -= 2;
				}
				if (this.field.battlefieldState.growth >= 2 && move.id === 'aciddownpour') {
					this.hint('The acid melted the bloom!')
					this.field.battlefieldState.growth = 1;
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'floralhealing') move.onHit = function (target, source) {
					let success = false;
					if (this.field.battlefieldState.growth >= 3) {
						success = !!this.heal(Math.ceil(target.baseMaxhp));
					} else {
						success = !!this.heal(Math.ceil(target.baseMaxhp * 0.5));
					}
					if (success && !target.isAlly(source)) {
						target.staleness = 'external';
					}
					if (!success) {
						this.add('-fail', target, 'heal');
						return this.NOT_FAIL;
					}
					return success;
				};
				if (move.id === 'growth') {
					const boost = this.field.battlefieldState.growth >= 3 ? 3 : 2;
					move.boosts = {atk: boost, spa: boost};
				}
				if (move.id === 'rototiller') move.onHitField = function (target, source) {
					const targets: Pokemon[] = [];
					let anyAirborne = false;
					for (const pokemon of this.getAllActive()) {
						if (!pokemon.runImmunity('Ground')) {
							this.add('-immune', pokemon);
							anyAirborne = true;
							continue;
						}
						targets.push(pokemon);
					}
					if (!targets.length && !anyAirborne) return false; // Fails when there are no grounded Grass types or airborne Pokemon
					for (const pokemon of targets) {
						this.boost({ atk: 2, spa: 2 }, pokemon, source);
					}
				};
				if (move.id === 'flowershield' && this.field.battlefieldState.growth >= 2) move.onHitField = function (t, source, move) {
					const targets: Pokemon[] = [];
					const boostAmount = (this.field.battlefieldState.growth >= 3)? 2 : 1
					for (const pokemon of this.getAllActive()) {
						if (
							(pokemon.hasType('Grass') || pokemon === source) &&
							(!pokemon.volatiles['maxguard'] ||
								this.runEvent('TryHit', pokemon, source, move))
						) {
							// This move affects every Grass-type Pokemon in play.
							targets.push(pokemon);
						}
					}
					let success = false;
					for (const target of targets) {
						success = this.boost({ def: boostAmount, spd: boostAmount }, target, source, move) || success;
					}
					return success;
				};
				if (this.field.battlefieldState.growth >= 3) {
					if (['poisonpowder', 'sleeppowder', 'stunspore'].includes(move.id)) move.accuracy = 85;
					if (move.id === 'sweetscent') move.boosts = {def: -1, spd: -1, evasion: -2};
				};
				if (this.field.battlefieldState.growth === 4) {
					if (move.id === 'sweetscent') move.boosts = {def: -2, spd: -2, evasion: -2};
				};
				if (this.field.battlefieldState.growth === 5) {
					if (['petalblizzard', 'petaldance', 'poisonpowder', 'powder', 'sleeppowder', 'spore', 'stunspore'].includes(move.id)) move.target = 'allAdjacentFoes';
					if (move.id === 'sweetscent') move.boosts = {def: -3, spd: -3, evasion: -2};
				};
			},
			onEffectiveness(typeMod, target, type, move) {
				if (type === 'Grass' && this.field.battlefieldState.growth >= 4) {
					if (move.id === 'cut') return 0;
					if (move.id === 'flyingpress' || this.dex.getEffectiveness(move, type) > 0) typeMod--;
					if (move.terrainType && this.dex.getEffectiveness(move.terrainType, type) > 0) typeMod--;
					return typeMod;
				}
				if (move.id === 'cut' && type === 'Grass' && this.field.battlefieldState.growth >= 2) return 1;
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility(['drought', 'drizzle', 'flowergift', 'flowerveil', 'grassysurge', 'orichalcumpulse'])) {
					this.hint(`${pokemon.name}'s ${pokemon.ability} grew the garden!`)
					this.field.battlefieldState.growth = Math.min(5, this.field.battlefieldState.growth + 1);
				};
			},
			onModifySpe(spe, pokemon) {
				if (this.field.battlefieldState.growth >= 4 && pokemon.hasAbility('chlorophyll') &&
					!(pokemon.species.id === 'leafeon' && pokemon.hasItem('leafeoncrest')) && !['sunnyday', 'desolateland'].includes(pokemon.effectiveWeather())) {
					return this.chainModify(2);
				}
			},
			onUseItem(item, pokemon) {
				if (item.id === 'syntheticseed') this.field.battlefieldState.growth = Math.min(5, this.field.battlefieldState.growth + (pokemon.hasAbility('ripen') ? 2 : 1));
			},
			onFieldStart() {
				this.field.battlefieldState.growth = 1;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Flower Garden Field');
			},
		},
		target: "all",
		type: "Grass",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	corruptedcavefield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Corrupted Cave Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'corruptedcavefield',
		condition: {
			seed: {
				item: 'syntheticseed',
				onUseItem(item, pokemon) {
					this.boost({def: 2});
					pokemon.trySetStatus('tox')
				},
			},
			fieldItems: {
				blacksludge: {
					onResidual(pokemon) {
						let modifier = 2;
						if (pokemon.hasType('Poison')) {
							this.heal(pokemon.baseMaxhp * modifier / 16);
						} else {
							this.damage(pokemon.baseMaxhp * modifier / 8);
						}
					},
				},
			},
			fieldConditions: {
				stealthrock: {
					onSwitchIn(pokemon) {
						if (pokemon.hasItem('heavydutyboots') || !this.dex.getImmunity('Poison', pokemon)) return;
						const effectiveness = this.dex.getEffectiveness('Poison', pokemon);
						this.damage(pokemon.maxhp * (2 ** effectiveness) / 8, pokemon);
						return;
					},
				},
				ingrain: {
					onResidual(pokemon) {
						let denominator = this.field.isTerrain('grassyterrain')? 8 : 16
						this.damage(pokemon.baseMaxhp / denominator);
					},
				},
			},
			fieldAbilities: {
				toxicboost: {
					onBasePower(basePower, attacker, defender, move) {
						if ((attacker.status === 'psn' || attacker.status === 'tox') && move.category === 'Physical') {
							return this.chainModify(2);
						}
					},
				},
				liquidooze: {
					onSourceTryHeal(damage, target, source, effect) {
						this.debug("Heal is occurring: " + target + " <- " + source + " :: " + effect.id);
						const canOoze = ['drain', 'leechseed', 'strengthsap'];
						if (canOoze.includes(effect.id)) {
							const damageMod = 2;
							this.damage(damage*damageMod);
							return 0;
						}
					},
				},
				poisonpoint: {
					onDamagingHit(damage, target, source, move) {
						if (this.checkMoveMakesContact(move, source, target)) {
							if (this.randomChance(6, 10)) {
								source.trySetStatus('psn', target);
							}
						}
					},
				},
				poisontouch: {
					onSourceDamagingHit(damage, target, source, move) {

						if (target.hasAbility('shielddust') || target.hasItem('covertcloak')) return;
						if (this.checkMoveMakesContact(move, target, source)) {
							if (this.randomChance(6, 10)) {
								target.trySetStatus('psn', source);
							}
						}
					},
				},
			},
			fieldType: 'Poison',
			naturePower: 'Gunk Shot',
			secretPower: {chance: 30, status: 'psn'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.id === 'appleacid') this.chainModify(1.5);
				if (move.type === 'Poison') {
					this.hint('The chemicals strengthened the attack.');
					this.chainModify(1.5);
				} 
				if (['Grass', 'Rock'].includes(move.type)) {
					this.hint('The corruption morphed the attack!');
					this.chainModify(1.2);
				} 
				if (move.type === 'Fairy') {
					this.hint('The corruption weakened the attack.');
					this.chainModify(0.5);
				} 
				if (move.type === 'Flying' && !move.flags.contact) {
					this.hint('The cave choked out the air!');
					this.chainModify(0.5);
				} 
				if (source.hasAbility('corrosion')) {
					this.chainModify(1.5);
				}
				if (move.id === 'seedflare') {
					this.hint("The move absorbed the filth!");
					this.chainModify(1.5);
				}
				if (['seedflare', 'solarbeam', 'solarblade', 'blastburn', 'eruption', 'heatwave', 'infernooverdrive', 'lavaplume'].includes(move.id)) {
					this.chainModify(1.3);
				}
			},
			onModifyMove(move, pokemon, target) {
				if (['diamondstorm', 'rockslide', 'rocktomb', 'smackdown', 'stoneedge'].includes(move.id)) move.fieldType = 'Poison';
				if (['gunkshot', 'sludgewave'].includes(move.id)) move.fieldType = 'Rock';
				if (move.id === 'tarshot') move.status = toID('psn');
				if (move.id === 'toxicthread') move.status = toID('tox');
			},
			onAfterMove(source, target, move) {
				if (move.flags.charge && !source.moveThisTurnResult) return;
				if (['purify', 'seedflare', 'solarbeam', 'solarblade'].includes(move.id)) {
					this.hint('The cave was purified!');
					this.field.setBattlefield('cavefield');
				};
				if (['blastburn', 'eruption', 'heatwave', 'infernooverdrive', 'lavaplume'].includes(move.id)) {
					this.hint("The cave's corruption combusted!");
					for (const pokemon of this.getAllActive()) {
						pokemon.damage(pokemon.baseMaxhp / 2);
					}
					this.field.setBattlefield('volcanicfield');
				}
			},
			onResidualPriority: 5,
			onResidual(target, source, effect) {
				if (target.isGrounded() && !target.hasType(['Poison', 'Steel']) && !target.hasAbility(['immunity', 'pastelveil', 'wonderskin'])) {
					target.trySetStatus('psn');
				};
				if (target.hasAbility('dryskin')) {
					if (target.hasType('Poison')) this.heal(target.maxhp/8, target);
					if (!target.hasType(['Poison', 'Steel'])) this.damage(target.maxhp/8, target);
				};
				if (target.hasAbility(['flowerveil', 'grasspelt', 'leafguard'])) {
					this.hint(`${target.name}'s foliage caused harm!`);
					this.damage(target.maxhp / 8, target);
				};
				if (!['psn', 'tox'].includes(target.status) && (target.hasAbility('poisonheal') ||
					(target.species.id === 'zangoose' && target.hasItem('zangoosecrest')))) {
					this.hint(`${target.name} was healed in the corruption!`)
					this.heal(target.maxhp / 8, target);
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Corrupted Cave Field');
			},
		},
		target: "all",
		type: "Poison",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	colosseumfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Colosseum Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'colosseumfield',
		condition: {
			seed: {
				item: 'syntheticseed',
				onUseItem(item, pokemon) {
					this.boost({atk: 1});
					if (pokemon.addVolatile('taunt')) pokemon.volatiles['taunt'].duration = 4;
				},
			},
			fieldAbilities: {
				competitive: {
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
							this.boost({ spa: 2 }, target, target, null, false, true);
							this.boost({ spd: 2 }, target, target, null, false, true);
						}
					},
				},
				defiant: {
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
							this.boost({ atk: 2 }, target, target, null, false, true);
							this.boost({ def: 2 }, target, target, null, false, true);
						}
					},
				},
				emergencyexit: {
					onEmergencyExit(originalHP, target) {
						if (!target.hp || target.hp > target.maxhp / 2 || originalHP <= target.maxhp / 2) return;
						this.boost({spe: 2}, target);
					},
				},
				quickdraw: {
					onFractionalPriority(priority, pokemon, target, move) {
						if (move.category !== "Status" && this.randomChance(3, 10)) {
							this.add('-activate', pokemon, 'ability: Quick Draw');
							move.willCrit = true;
							return 0.1;
						}
					},
				},
			},
			switchOrder: 200,
			fieldType: 'Steel',
			naturePower: 'Beat Up',
			secretPower: {chance: 30, self: {boosts: {atk: 1}}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (source.hasAbility('skilllink') && move.multihit && Array.isArray(move.multihit) && move.multihit.length) {
					this.chainModify(1.2);
				};
				if (['beatup', 'fellstinger', 'payday', 'pursuit', 'reversal'].includes(move.id)) {
					if (move.id === 'beatup') this.hint('The fighters rallied together!');
					if (move.id === 'fellstinger') this.hint('The coup de grace!');
					if (move.id === 'payday') this.hint('The audience hurled coins down!');
					if (move.id === 'pursuit') this.hint('There is no escape!');
					if (move.id === 'reversal') this.hint('For Honor!');
					this.chainModify(2);
				};
				if (['bonerush', 'boneclub', 'bonemerang', 'brutalswing', 'bulletpunch', 'clangingscales', 'clangoroussoulblaze', 'electroweb', 'firstimpression', 'leafblade', 'meteorassault', 'meteormash', 'nightslash', 'payback', 'punishment', 'psychocut', 'sacredsword', 'secretsword', 'smackdown', 'smartstrike', 'steamroller', 'submission', 'vinewhip'].includes(move.id)) {
					this.hint('For Glory!');
					this.chainModify(1.5);
				};
				if (['anchorshot', 'crabhammer', 'dragonhammer', 'drillpeck', 'drillrun', 'firelash', 'icehammer', 'iciclespear', 'powerwhip', 'shadowbone', 'spiritshackle', 'stormthrow', 'suckerpunch', 'throatchop', 'woodhammer'].includes(move.id)) {
					this.hint('For Honor!');
					this.chainModify(1.2);
				}
			},
			onTryHit(target, source, move) {
				if (move.ohko && target.hasAbility('stalwart') && !this.suppressingAbility(target)) {
					this.add('-immune', target, '[from] ability: Stalwart');
					return null;
				}
			},
			onDamagePriority: -30,
			onDamage(damage, target, source, effect) {
				if (effect.id === 'spikyshield') return damage * 2;
				if (target.hasAbility('stalwart') && !this.suppressingAbility(target) && target.hp === target.maxhp && damage >= target.hp && effect && effect.effectType === 'Move') {
					this.add('-ability', target, 'Stalwart');
					this.hint(`${target.name} hung on with Stalwart in the Colosseum!`)
					return target.hp - 1;
				};
				if (effect.effectType !== 'Move' && target.hasAbility('wonderguard')) {
					if (effect.effectType === 'Ability') this.add('-activate', source, 'ability: ' + effect.name);
					return false;
				}
			},
			onTryMove(source, target, move) {
				if (move.forceSwitch && move.basePower === 0 && move.id !== 'roar'){
					this.add('-fail', source, `move: ${move.name}`);
					this.attrLastMove('[still]');
					return null;
				};
				if (['batonpass', 'encore', 'whirlwind'].includes(move.id)) {
					if (move.id === 'batonpass') this.hint('There can be no retreat!');
					if (move.id === 'encore') this.hint('The audience demands fighting not repetition!');
					if (move.id === 'whirlwind') this.hint(`${target.name} stands their ground in the arena!!`)
					this.add('-fail', source, `move: ${move.name}`);
					this.attrLastMove('[still]');
					return null;
				};
			},
			onModifyMove(move, pokemon, target) {
				if (move.forceSwitch) move.forceSwitch = false;
				if (target?.hasAbility(['rattled', 'wimpout'])) move.willCrit = true;
				if (move.id === 'firstimpression') move.flags.protect = undefined;
				if (move.id === 'flatter') move.boosts = {spa: 2};
				if (move.id === 'howl') move.boosts = {atk: 2};
				if (move.id === 'noretreat') move.boosts = {atk: 2, def: 2, spa: 2, spd: 2, spe: 2};
				if (move.id === 'roar') move.self = {boosts: {atk: 2}};
				if (move.id === 'swagger') move.boosts = {atk: 3};
				if (move.id === 'swordsdance') move.boosts = {atk: 3};
			},
			onAfterFaint(length, target, source, effect) {
				if (effect && effect.effectType === 'Move') {
					const bestStat = target.getBestStat(true, true);
					this.boost({ [bestStat]: length }, source);
				};
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility(['battlearmor', 'shellarmor'])) {
					this.hint(`${pokemon.name}'s shining armor boosted its Defense!`)
					this.boost({def: 1});
				};
				if (pokemon.hasAbility('dauntlessshield')) {
					this.hint(`${pokemon.name}'s shining armor boosted its Defense! ${pokemon.name}'s magical power boosted its Special Defense!`)
					this.boost({def: 1, spd: 1});
				};
				if (pokemon.hasAbility(['intrepidsword', 'justified', 'noguard'])) {
					this.hint(`${pokemon.name}'s ferocious heart boosted its Attack! ${pokemon.name}'s ferocious heart boosted its Special Attack!`)
					this.boost({atk: 1, spa: 1});
				};
				if (pokemon.hasAbility(['magicguard', 'mirrorarmor'])) {
					this.hint(`${pokemon.name}'s magical power boosted its Special Defense!`)
					this.boost({spd: 1});
				};
			},
			onTryBoost(boost, target, source, effect) {
				if (effect?.id === 'kingsshield' && boost.atk) { boost.atk = -2; boost.spa = -2; }
			},
			onDragOut() {
				return false;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Colosseum Field');
			},
		},
		target: "all",
		type: "Fighting",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	concertvenuefield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Concert Venue Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'concertvenuefield',
		condition: {
			seed: {
				item: 'syntheticseed',
				onUseItem(item, pokemon) {
					this.boost({spa: 1});
					pokemon.addVolatile('helpinghand');
				},
			},
			fieldItems: {
				dusknoircrest: {
					onBasePower(basePower, pokemon) {
						if (pokemon.species.id === 'dusknoir' && basePower <= 80) return this.chainModify(1.5);
					},
				},
			},
			fieldConditions: {
				encore: {
					durationCallback(source, effect) {
						return 6;
					},
				},
			},
			fieldAbilities: {
				technician: {
					onBasePower(basePower) {
						if (this.modify(basePower, this.event.modifier) <= 80) return this.chainModify(1.5);
					},
				},
				punkrock: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.flags.sound) return this.chainModify(1.5);
					},
				},
				junglebeat: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.flags.sound) return this.chainModify(1.5);
					},
				},
			},
			damageRoll(damage) {
				const hype = this.field.battlefieldState.hype;
				if (hype === 0) return Math.trunc(damage * 0.85);
				if (hype === 3) return damage;
			},
			afterMiss() {
				this.field.battlefieldState.hype = Math.max(0, this.field.battlefieldState.hype - 1);
			},
			fieldType: 'Normal',
			naturePower: 'Hyper Voice',
			secretPower: {chance: 30, volatileStatus: 'flinch'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.flags.sound) {
					this.hint('Loud and clear!');
					this.chainModify(1.5);
				};
				if (['acid', 'acidspray', 'circlethrow', 'dragontail', 'drumbeating', 'fakeout', 'firstimpression', 'rollout'].includes(move.id)) {
					this.hint("MOSHPIT!!!");
					this.chainModify(1.5);
				};
				if (['rage', 'thrash', 'frustration', 'outrage', 'stompingtantrum'].includes(move.id) && this.field.battlefieldState.hype <=1) {
					this.hint('The outraged audience is rioting!');
					this.chainModify(1.5);
				}
			},
			onModifyCritRatio(ratio, source) {
				if (source.volatiles['dragoncheer']) return ratio + 1;
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'feverpitch' && [0, 3].includes(this.field.battlefieldState.hype)) {
					const loud = this.field.battlefieldState.hype === 3;
					move.basePower = loud ? 130 : 40;
					if (move.magnitude !== 12) move.magnitude = loud ? 11 : 5;
				}
				if (move.id === 'clangoroussoul') move.onTry = function (source) {
					if (source.hp <= (source.maxhp * 50 / 100) || source.maxhp === 1) return false;
				};
				if (move.id === 'clangoroussoul') move.onHit = function (pokemon) {
					this.directDamage(pokemon.maxhp * 50 / 100);
				};
				if (move.id === 'acidarmor') move.boosts = {def: 3};
				if (move.id === 'clangoroussoul') move.boosts = {atk: 2, def: 2, spa: 2, spd: 2, spe: 2}
				if (move.id === 'growl') move.boosts = {atk: -2};
				if (move.id === 'metalsound') move.boosts = {spd: -3};
				if (move.id === 'howl') move.boosts = {atk: 2};
				if (move.id === 'roar') move.self = {boosts: {atk: 2}};
				if (move.id === 'screech') move.boosts = {def: -3};
				if (move.id === 'sing') move.accuracy = 100;
				if (move.id === 'workup') move.boosts = {atk: 2, spa: 2};
				if (move.id === 'magnitude' && [0, 3].includes(this.field.battlefieldState.hype)) {
					move.magnitude = this.field.battlefieldState.hype === 3 ? 10 : 4;
					move.basePower = move.magnitude === 10 ? 150 : 10;
				}
				if (this.field.battlefieldState.hype === 3) {
					let bp = 0;
					if (move.id === 'spitup') bp = 300;
					if (['trumpcard', 'reversal', 'flail'].includes(move.id)) bp = 200;
					if (['electroball', 'gyroball', 'dragonenergy', 'eruption', 'waterspout'].includes(move.id)) bp = 150;
					if (['heatcrash', 'heavyslam', 'grassknot', 'lowkick', 'crushgrip', 'wringout'].includes(move.id)) bp = 120;
					if (move.id === 'hardpress') bp = 100;
					if (['pikapapow', 'veeveevolley', 'return', 'frustration'].includes(move.id)) bp = 102;
					if (bp) {
						move.basePower = bp;
						move.basePowerCallback = undefined;
					}
				}
				if (move.id === 'fling') {
					move.onPrepareHit = function (target, source, move) {
						if (source.ignoringItem(true)) return false;
						const item = source.getItem();
						if (!this.singleEvent('TakeItem', item, source.itemState, source, source, move, item)) return false;
						if (!item.fling) return false;
						move.basePower = this.field.battlefieldState.hype === 3 ? 130 : item.fling.basePower;
						this.debug(`BP: ${move.basePower}`);
						if (item.isBerry) {
							move.onHit = function (foe) {
								if (this.singleEvent('Eat', item, null, foe, null, null)) {
									this.runEvent('EatItem', foe, null, null, item);
									if (item.id === 'leppaberry') foe.staleness = 'external';
								}
								if (item.onEat) foe.ateBerry = true;
							};
						} else if (item.fling.effect) {
							move.onHit = item.fling.effect;
						} else {
							if (!move.secondaries) move.secondaries = [];
							if (item.fling.status) {
								move.secondaries.push({ status: item.fling.status });
							} else if (item.fling.volatileStatus) {
								move.secondaries.push({ volatileStatus: item.fling.volatileStatus });
							}
						}
						source.addVolatile('fling');
					}
				};
				if (move.id === 'naturalgift') {
					move.onPrepareHit = function (target, pokemon, move) {
						if (pokemon.ignoringItem()) return false;
						const item = pokemon.getItem();
						if (!item.naturalGift) return false;
							move.basePower = this.field.battlefieldState.hype === 3 ? 100 : item.naturalGift.basePower;
						this.debug(`BP: ${move.basePower}`);
						pokemon.setItem('');
						pokemon.lastItem = item.id;
						pokemon.usedItemThisTurn = true;
						this.runEvent('AfterUseItem', pokemon, null, null, item);
					}
				};
				if (move.id === 'partingshot') {
					move.onHit = function (target, source, move) {
						const success = this.boost({ atk: -2, spa: -2 }, target, source);
						if (!success && !target.hasAbility('mirrorarmor')) {
							delete move.selfSwitch;
						}
					}
				}
			},
			onCriticalHit(pokemon, source, move) {
				this.hint('The critical hit is getting the crowd hyped!')
				this.field.battlefieldState.hype += 1;
			},
			onAfterMove(source, target, move) {
				if (['allAdjacentFoes', 'allAdjacent'].includes(move.target) && this.gameType === 'doubles') {
					this.hint('The wide area attack is getting the crowd hyped!');
					this.field.battlefieldState.hype += 1;
				};
				if (!['alluringvoice', 'confide', 'eeriespell', 'grasswhistle', 'healbell', 'perishsong', 'psychicnoise', 'snore', 'torchsong'].includes(move.id) && move.flags.sound) {
					this.hint('The song is getting the audience hyped!');
					this.field.battlefieldState.hype += 1;
				};
				if (['aquabatics', 'dragondance', 'drumbeating', 'featherdance', 'fierydance', 'firstimpression', 'petaldance', 'quiverdance', 'revelationdance', 'rollout', 'swagger', 'swordsdance', 'workup'].includes(move.id)) {
					this.hint('The stunning dance makes the audience go wild!');
					this.field.battlefieldState.hype += 1;
				};
				if (['focusenergy', 'followme', 'laserfocus', 'luckychant', 'spotlight'].includes(move.id)) {
					this.hint("The audience's full attention is on the stage!");
					this.field.battlefieldState.hype += 2;
				};
				if (['explosion', 'selfdestruct'].includes(move.id)) {
					this.hint("The audience cheers for the explosive finish!!");
					this.field.battlefieldState.hype = 3;
				};
				if (['babydolleyes', 'embargo', 'playnice', 'quash', 'slackoff', 'throatchop', 'tickle', 'yawn'].includes(move.id)) {
					this.hint("The crowd is booing, they want action!");
					this.field.battlefieldState.hype -= 1;
				};
				if (source.moveThisTurnResult && ['sheercold', 'coldtruth'].includes(move.id)) {
					this.hint("The freezing cold drives the audience away...");
					this.field.battlefieldState.hype = 0;
				};
			},
			onTryBoost(boost, target, source, effect) {
				if (boost.evasion || (boost.accuracy && boost.accuracy < 0)) {
					this.hint('The crowd is booing!')
					this.field.battlefieldState.hype -= 1;
				}
			},
			onSetStatus(status, target, source, effect) {
				if (status.id !== 'slp' || this.field.battlefieldState.hype < 2) return;
				if ((effect as Move)?.status) {
					this.add('-immune', target, '[from] field: Concert Venue Field');
				}
				return false;
			},
			onTryAddVolatile(status, target) {
				if (status.id === 'yawn' && this.field.battlefieldState.hype >= 2) {
					this.add('-immune', target, '[from] field: Concert Venue Field');
					return null;
				}
			},
			onUpdate(pokemon) {
				if (this.field.battlefieldState.hype > 3) this.field.battlefieldState.hype = 3;
				if (this.field.battlefieldState.hype < 0) this.field.battlefieldState.hype = 0;
				if (this.field.battlefieldState.hype === 3 && !pokemon.volatiles['metronome']) pokemon.addVolatile('metronome');
				if (pokemon.status === 'slp' && this.field.battlefieldState.hype >= 2) {
					this.add('-activate', pokemon, 'ability: Insomnia');
					pokemon.cureStatus();
				}
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility(['galvanize', 'heavymetal', 'plus', 'punkrock', 'solidrock'])) {
					this.hint(`${pokemon.name}'s ${pokemon.ability} is getting the crowd hyped!`);
					this.field.battlefieldState.hype += 1;
				};
				if (pokemon.hasAbility(['klutz', 'minus'])) {
					this.hint('The crowd is booing!');
					this.field.battlefieldState.hype -= 1;
				};
				if (this.field.battlefieldState.hype > 0 && pokemon.hasAbility(['emergencyexit', 'runaway'])) {
					this.hint(`${pokemon.name} wants to get away from the noise!`);
					this.boost({spe: 1});
				};
				if (pokemon.hasAbility(['heavymetal', 'punkrock', 'rockhead', 'solidrock', 'soundproof'])) {
					this.hint(`${pokemon.name} is accustomed to the music due to ${pokemon.ability}!`);
					this.boost({def: 1});
				};
				if (this.field.battlefieldState.hype >= 2 && pokemon.hasAbility('rattled')) {
					this.hint(`${pokemon.name} wants to get away from the noise!`)
				};
			},
			onFieldStart() {
				this.field.battlefieldState.hype = 0;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Concert Venue Field');
			},
		},
		target: "all",
		type: "Normal",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	backalleyfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Back Alley Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'backalleyfield',
		condition: {
			seed: {
				item: 'syntheticseed',
				onUseItem(item, pokemon) {
					this.boost({atk: 1, accuracy: 1});
				},
			},
			fieldAbilities: {
				stench: {
					onModifyMove(move) {
						if (move.category !== "Status") {
							this.debug('Adding Stench flinch');
							if (!move.secondaries) move.secondaries = [];
							for (const secondary of move.secondaries) {
								if (secondary.volatileStatus === 'flinch') return;
							}
							const chanceMod = 2
							move.secondaries.push({
								chance: 10*chanceMod,
								volatileStatus: 'flinch',
							});
						}
					},
				},
				download: {
					onStart(pokemon) {
						let totaldef = 0;
						let totalspd = 0;
						const boostAmount = 2
						for (const target of pokemon.foes()) {
							totaldef += target.getStat('def', false, true);
							totalspd += target.getStat('spd', false, true);
						}
						if (totaldef && totaldef >= totalspd) {
							this.boost({ spa: boostAmount });
						} else if (totalspd) {
							this.boost({ atk: boostAmount });
						}
					},
				},
				defiant: {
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
							this.boost({ atk: 3 }, target, target, null, false, true);
						}
					},
				},
				frisk: {
					onStart(pokemon) {
						for (const target of pokemon.foes()) {
							if (target.item) {
								this.add('-item', target, target.getItem().name, '[from] ability: Frisk', `[of] ${pokemon}`);
								if (!pokemon.item) {
									const yourItem = pokemon.takeItem(target);
									if (!yourItem) continue;
									if (!target.setItem(yourItem)) {
										pokemon.item = yourItem.id;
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
					onModifyAtk(atk) {
						return this.modify(atk, 1.75);
					},
					onSourceModifyAccuracy(accuracy, target, source, move) {
						if (move.category === 'Physical' && typeof accuracy === 'number') {
							return this.chainModify([2, 3]);
						}
					},
				},
				defragment: {
					onStart(pokemon) {
						let atk = 0;
						let spa = 0;
						for (const foe of pokemon.foes()) {
							atk += foe.getStat('atk', false, true);
							spa += foe.getStat('spa', false, true);
						}
						const amount = 2;
						this.boost(spa > atk ? {spd: amount} : {def: amount}, pokemon);
					},
				},
			},
			fieldType: 'Steel',
			naturePower: 'Beat Up',
			secretPower: {chance: 30, status: 'psn'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.type === 'Dark' && move.category === 'Physical') {
					this.hint('Street rules!');
					this.chainModify(1.5);
				};
				if (move.type === 'Steel') this.chainModify(1.3);
				if (move.type === 'Bug') {
					this.hint('In the cracks and the walls!');
					this.chainModify(1.3);
				};
				if (move.type === 'Poison') {
					this.hint('All kinds of pollution strengthening the attack!');
					this.chainModify(1.3);
				};
				if (move.type === 'Fairy') {
					this.hint('This is no place for fairytales...');
					this.chainModify(0.5);
				};
				if (['firstimpression', 'beatup', 'infestation', 'payday', 'shadowsneak', 'smog', 'spectralthief', 'steamroller', 'technoblast'].includes(move.id)) {
					if (move.id === 'firstimpression') this.hint('An overwhelming first impression!');
					if (move.id === 'beatup') this.hint('A crowd is gathering!');
					if (move.id === 'payday') this.hint('Gotta make ends meet somehow...');
					if (move.id === 'smog') this.hint('The city smog is suffocating');
					if (move.id === 'spectralthief') this.hint('Careful on the street!');
					if (move.id === 'technoblast') this.hint('The power of science is amazing!');
					this.chainModify(1.5);
				};
				if (['aerialace', 'aircutter', 'airslash', 'aquacutter', 'behemothblade', 'ceaselessedge', 'crosspoison', 'cut', 'furycutter', 'hexingslash', 'leafblade', 'nightslash', 'psychocut', 'razorleaf', 'razorshell', 'sacredsword', 'slashandburn', 'solarblade', 'slash', 'stoneaxe', 'xscissor'].includes(move.id)) {
					this.hint('A knife glints in the dark!');
					this.chainModify(1.5);
				};
				if (['crushclaw', 'direclaw', 'dragonclaw', 'metalclaw', 'radiantclaw', 'shadowclaw'].includes(move.id)) this.chainModify(1.5);
				if (['branchpoke', 'drillpeck', 'drillrun', 'falsesurrender', 'fellstinger', 'furyattack', 'gildedarrow', 'gildedhelix', 'glaciallance', 'hornattack', 'hornleech', 'megahorn', 'needlearm', 'peck', 'pinmissile', 'pluck', 'poisonjab', 'poisonsting', 'quicksilverspear', 'twineedle', 'smartstrike'].includes(move.id)) {
					this.hint('Better watch your back...');
					this.chainModify(1.5);
				};
				if (['boomburst', 'echoedvoice', 'hypervoice', 'uproar'].includes(move.id)) {
					this.chainModify(1.3);
				}
				const item = target.getItem();
				if (['covet', 'thief'].includes(move.id) && !source.item && target.item &&
					(!target.volatiles['substitute'] || move.infiltrates) && (!target.hasAbility('stickyhold') || this.suppressingAbility(target)) &&
					this.singleEvent('TakeItem', item, target.itemState, target, source, move, item) &&
					this.singleEvent('TakeItem', item, target.itemState, source, target, move, item)) {
					this.chainModify(2);
				};
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'firstimpression') move.fieldType = 'Dark';
				if (move.id === 'partingshot') move.onHit = function (target, source, move) {

					const boostTable = {atk: -2, spa: -2};
					const success = this.boost(boostTable, target, source);
					if (!success && !target.hasAbility('mirrorarmor')) {
						delete move.selfSwitch;
					}
				};
				if (move.id  === 'corrosivegas') move.boosts = {atk: -1, def: -1, spa: -1, spd: -1, spe: -1};
				if (move.id === 'faketears') move.boosts = {spd: -3};
				if (move.id === 'nastyplot') move.boosts = {spa: 3};
				if (['poisongas', 'smog'].includes(move.id)) {move.accuracy = true; move.status = toID('tox');}
				if (move.id === 'smokescreen') move.boosts = {accuracy: -2};
				if (move.id === 'snarl') move.secondaries = [{chance: 100, boosts: {spa: -2}}];
				if (move.id === 'switcheroo') {
					move.boosts = {atk: -1};
					move.selfBoost = {boosts: {atk: 1}};
				};
				if (move.id === 'trick') {
					move.boosts = {spa: -1};
					move.selfBoost = {boosts: {spa: 1}};
				};
				if (move.id === 'conversion') move.zMove = { boost: { atk: 2, def: 2, spa: 2, spd: 2, spe: 2 } };
			},
			onHit(target, source, move) {
				if (move.id != 'snatch') return;
				const stats: BoostID[] = [];
				let stat: BoostID;
				for (stat in target.boosts) {
					if (target.boosts[stat] < 6) {
						stats.push(stat);
					}
				}
				if (stats.length) {
					const randomStat = this.sample(stats);
					const boost: SparseBoostsTable = {};
					boost[randomStat] = 2;
					this.boost(boost);
				} else {
					return false;
				}
			},
			onAfterMove(source, target, move) {
				if (['boomburst', 'echoedvoice', 'hypervoice', 'uproar'].includes(move.id)) {
					this.hint('Cops! Everyone scatter!');
					this.field.setBattlefield('cityfield');
				}
			},
			onAfterMoveSecondarySelf(pokemon, target, move) {
				if (['pursuit', 'vileassault'].includes(move.id)) {
					if (!target || target.fainted || target.hp <= 0) this.boost({ spe: 1 }, pokemon, pokemon, move);
				};
			},
			onTryHealPriority: 1,
			onTryHeal(damage, target, source, effect) {
				if (effect.effectType === 'Item' || effect.effectType === 'Move' || ['drain', 'leechseed', 'ingrain', 'aquaring', 'wish'].includes(effect.id)) {
					return this.chainModify([2, 3]);
				}
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility(['anticipation', 'forewarn'])) {
					this.hint(`${pokemon.name} is getting ready to defend itself because of its ${pokemon.ability}!`);
					this.boost({def: 1, spd: 1});
				};
				if (pokemon.hasAbility('magician')) {
					this.hint(`The Street Magician's tricks raise ${pokemon.name}'s Special Attack!`);
					this.boost({spa: 1});
				};
				if (pokemon.hasAbility(['merciless', 'pickpocket'])) {
					this.hint(`Merciless cutpurses like ${pokemon.name} get ready to strike!`);
					this.boost({atk: 1});
				};
				if (pokemon.hasAbility('rattled')) {
					this.hint(`The gloomy backalley makes ${pokemon.name} ready to bolt!`);
					this.boost({spe: 1});
				};
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Back Alley Field');
			},
		},
		target: "all",
		type: "Dark",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	cityfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "City Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'cityfield',
		condition: {
			seed: {
				item: 'syntheticseed',
				onUseItem(item, pokemon) {
					this.boost({atk: 1, accuracy: 1});
				},
			},
			fieldAbilities: {
				stench: {
					onModifyMove(move) {
						if (move.category !== "Status") {
							this.debug('Adding Stench flinch');
							if (!move.secondaries) move.secondaries = [];
							for (const secondary of move.secondaries) {
								if (secondary.volatileStatus === 'flinch') return;
							}
							const chanceMod = 2
							move.secondaries.push({
								chance: 10*chanceMod,
								volatileStatus: 'flinch',
							});
						}
					},
				},
				competitive: {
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
							this.boost({ spa: 3 }, target, target, null, false, true);
						}
					},
				},
				download: {
					onStart(pokemon) {
						let totaldef = 0;
						let totalspd = 0;
						const boostAmount = 2
						for (const target of pokemon.foes()) {
							totaldef += target.getStat('def', false, true);
							totalspd += target.getStat('spd', false, true);
						}
						if (totaldef && totaldef >= totalspd) {
							this.boost({ spa: boostAmount });
						} else if (totalspd) {
							this.boost({ atk: boostAmount });
						}
					},
				},
				frisk: {
					onStart(pokemon) {
						for (const target of pokemon.foes()) {
							this.hint('Just a routine inspection.'); this.boost({spd: -1}, target)
							if (target.item) {
								this.add('-item', target, target.getItem().name, '[from] ability: Frisk', `[of] ${pokemon}`);
							}
						}
					},
				},
				hustle: {
					onModifyAtk(atk) {
						return this.modify(atk, 1.75);
					},
					onSourceModifyAccuracy(accuracy, target, source, move) {
						if (move.category === 'Physical' && typeof accuracy === 'number') {
							return this.chainModify([2, 3]);
						}
					},
				},
				defragment: {
					onStart(pokemon) {
						let atk = 0;
						let spa = 0;
						for (const foe of pokemon.foes()) {
							atk += foe.getStat('atk', false, true);
							spa += foe.getStat('spa', false, true);
						}
						const amount = 2;
						this.boost(spa > atk ? {spd: amount} : {def: amount}, pokemon);
					},
				},
			},
			fieldType: 'Normal',
			naturePower: 'Smog',
			secretPower: {chance: 30, status: 'psn'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.type === 'Normal' && move.category === 'Physical') {
					this.hint('The hustle and bustle of the city!');
					this.chainModify(1.5);
				};
				if (move.type === 'Bug') {
					this.hint('In the cracks and the walls!');
					this.chainModify(1.3);
				};
				if (move.type === 'Poison') {
					this.hint('All kinds of pollution strengthened the attack!');
					this.chainModify(1.3);
				};
				if (move.type === 'Steel') {
					this.hint('The right tool for the job!');
					this.chainModify(1.3);
				};
				if (['firstimpression', 'beatup', 'payday', 'smog', 'steamroller', 'technoblast'].includes(move.id)) {
					if (move.id === 'firstimpression') this.hint('An overwhelming first impression!');
					if (move.id === 'beatup') this.hint('A crowd is gathering!');
					if (move.id === 'payday') this.hint('Working 9 to 5 forthis!');
					if (move.id === 'smog') this.hint('The city smog is suffocating');
					if (move.id === 'technoblast') this.hint('The power of science is amazing!');
					this.chainModify(1.5);
				};
				if (['covet', 'pursuit', 'thief'].includes(move.id)) {
					this.chainModify(1.3)
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'firstimpression') move.fieldType = 'Normal';
				if (move.id === 'autotomize') move.boosts = {spe: 3};
				if (move.id === 'corrosivegas') move.boosts = {atk: -1, def: -1, spa: -1, spd: -1, spe: -1};
				if (['poisongas', 'smog'].includes(move.id)) {move.accuracy = true; move.status = toID('tox');};
				if (move.id === 'shiftgear') move.boosts = {atk: 2, spe: 2};
				if (move.id === 'smokescreen') move.boosts = {accuracy: -2};
				if (move.id === 'workup') move.boosts = {atk: 2, spa: 2};
				if (['celebrate', 'conversion', 'happyhour'].includes(move.id)) move.zMove = { boost: { atk: 2, def: 2, spa: 2, spd: 2, spe: 2 } };
				if (move.id === 'recycle') {
					move.onHit = function (pokemon) {
						if (pokemon.item || !pokemon.lastItem) return false;
						const item = pokemon.lastItem;
						pokemon.lastItem = '';
						this.add('-item', pokemon, this.dex.items.get(item), '[from] move: Recycle');
						pokemon.setItem(item);
						const stats: BoostID[] = [];
						let stat: BoostID;
						for (stat in pokemon.boosts) {
							if (pokemon.boosts[stat] < 6) {
								stats.push(stat);
							}
						}
						if (stats.length) {
							const randomStat = this.sample(stats);
							const boost: SparseBoostsTable = {};
							boost[randomStat] = 1;
							this.boost(boost);
							this.hint('Reduce, reuse, recycle!')
						} else {
							return false;
						}
					}
				}
			},
			onAfterMove(source, target, move) {
				if (['covet', 'pursuit', 'thief'].includes(move.id)) {
					this.hint('The criminal ran into a backalley!')
					this.field.setBattlefield('backalleyfield');
				}
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility('bigpecks')) {
					this.hint(`${pokemon.name}'s Big Pecks raise tis Defense!`);
					this.boost({def: 1});
				};
				if (pokemon.hasAbility('earlybird')) {
					this.hint(`The early bird catches the worm!`);
					this.boost({atk: 1});
				};
				if (pokemon.hasAbility('pickup')) {
					this.hint(`${pokemon.name} is picking up Speed!`);
					this.boost({spe: 1});
				};
				if (pokemon.hasAbility('rattled')) {
					this.hint(`The busy city is rattling ${pokemon.name}!`);
					this.boost({spe: 1});
				};
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: City Field');
			},
		},
		target: "all",
		type: "Normal",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	swampfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Swamp Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'swampfield',
		condition: {
			seed: {
				item: 'telluricseed',
				onUseItem(item, pokemon) {
					this.boost({def: 1});
					pokemon.setAbility('clearbody');
					this.add('-ability', pokemon, 'Clear Body', '[from] item: Telluric Seed');
				},
			},
			fieldMoves: {
				dive: {
					onTryMove(attacker, defender, move) {
						if (attacker.removeVolatile(move.id)) {
							return;
						}
						if (attacker.hasAbility('gulpmissile') && attacker.species.name === 'Cramorant' && !attacker.transformed) {
							attacker.formeChange('cramorantgulping', move);
						}
						this.add('-prepare', attacker, move.name);
						if (!this.runEvent('ChargeMove', attacker, defender, move)) {
							return;
						}
						attacker.addVolatile('twoturnmove', defender);
						return null;
					},
				},
			},
			fieldConditions: {
				aquaring: {
					onResidual(pokemon) {
						this.heal(pokemon.baseMaxhp / 8);
					},
				},
			},
			fieldAbilities: {
				gulpmissile: {
					onSourceTryPrimaryHit(target, source, effect) {
						if (effect?.id === 'surf' && source.hasAbility('gulpmissile') && source.species.name === 'Cramorant') {
							source.formeChange('cramorantgulping', effect);
						}
					},
				},
				gooey: {
					onDamagingHit(damage, target, source, move) {
						if (this.checkMoveMakesContact(move, source, target, true)) {
							this.add('-ability', target, 'Gooey');
							let boostVal = -2;
							this.boost({spe: boostVal}, source, target, null, true);
						}
					},
				},
				foamspray: {
					onDamagingHit(damage, target) {
						const def = -2;
						for (const pokemon of target.adjacentFoes().concat(target.adjacentAllies())) this.boost({def}, pokemon, target);
					},
				},
			},
			pledges: ['waterpledge', 'grasspledge'],
			fieldType: 'Water',
			naturePower: 'Muddy Water',
			secretPower: {chance: 30, boosts: {spe: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (['Bug', 'Water', 'Grass'].includes(move.type)) {
					if (move.type === 'Bug') this.hint('Bugs are swarming everywhere!');
					if (move.type === 'Water') this.hint('The dampness strengthened the attack!');
					if (move.type === 'Grass') this.hint('Thick mangroves line the area!');
					this.chainModify(1.3);
				};
				if (move.type === 'Fire') {
					this.hint('The dampness weakened the flame...');
					this.chainModify(0.8);
				};
				if (['smackdown', 'thousandarrows', 'brine', 'gunkshot', 'hydrovortex', 'mudbarrage', 'mudbomb', 'mudshot', 'mudslap', 'muddywater', 'savagespinout', 'sludgewave'].includes(move.id)) {
					this.hint('The murk strengthened the attack!');
					this.chainModify(1.5);
				};
				if (['bulldoze', 'earthquake', 'magnitude'].includes(move.id)) {
					this.hint('The attack dissipated in the soggy ground...');
					this.chainModify(0.25);
				}
			},
			onModifyMove(move, pokemon, target) {
				if (['smackdown', 'thousandarrows'].includes(move.id)) move.fieldType = 'Water';
				if (move.id === 'shelter') move.boosts = {def: 3};
				if (['poisonpowder', 'sleeppowder', 'stunspore'].includes(move.id)) move.accuracy = 100;
				if (move.id === 'mudshot') move.secondaries = [{chance: 100, boosts: {spe: -2}}];
				if (move.id === 'strugglebug') move.secondaries = [{chance: 100, boosts: {spa: -2}}];
			},
			onTryMove(source, target, move) {
				if (['explosion', 'mindblown', 'selfdestruct'].includes(move.id)){
					this.add('-fail', source, `move: ${move.name}`);
					this.attrLastMove('[still]');
					this.hint('The dampness prevents the explosion!')
					return null;
				};
			},
			onHit(target, source, move) {
				if (!(['attackorder', 'strengthsap', 'stringshot'].includes(move.id) || move.drain)) return;
				const stat = this.sample(['atk', 'def', 'spa', 'spd', 'spe']);
				this.boost({[stat]: -1}, target, source, move);
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility('rattled')) this.boost({spe: 1});
			},
			onAfterMove(source, target, move) {
				if (move.id === 'roar') this.hint("What are ya doin' in my swamp?!");
			},
			onResidualOrder: 7,
			onResidual(target, source, effect) {
				if (target.hasAbility('dryskin')) {
					this.hint(`${target.name}'s Dry Skin was healed by the mist!`);
					this.heal(target.baseMaxhp/16, target);
				};
				if (target.hasAbility('watercompaction') && target.isGrounded()) {
					this.boost({def: 2});
				};
				if (target.isGrounded() && !target.hasItem(['heavydutyboots', 'clearamulet']) && !target.hasAbility(['clearbody', 'propellertail', 'quickfeet', 'swiftswim', 'whitesmoke'])) {
					this.hint(`${target.name}'s Speed sank...!`)
					this.boost({spe: target.volatiles['partiallytrapped'] ? -2 : -1});
				};
				if (target.volatiles['leechseed'] || ['infestation', 'snaptrap'].includes(target.volatiles['partiallytrapped']?.sourceEffect?.id) ||
					target.volatiles['trapped']?.sourceEffect?.id === 'spiderweb') {
					const stat = this.sample(['atk', 'def', 'spa', 'spd', 'spe']);
					this.boost({[stat]: -1}, target);
				}
				if (target.status === 'slp') {
					this.hint(`${target.name}'s strength is sapped by the swamp!`);
					this.damage(target.baseMaxhp / (target.volatiles['partiallytrapped'] ? 8 : 16), target);
				};
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Swamp Field');
			},
		},
		target: "all",
		type: "Water",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	corrosivefield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Corrosive Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'corrosivefield',
		condition: {
			seed: {
				item: 'telluricseed',
				onUseItem(item, pokemon) {
					pokemon.addVolatile('banefulbunker');
				},
			},
			fieldConditions: {
				toxicspikes: {
					onSwitchIn(pokemon) {
						if (pokemon.hasType('Poison')) return;
						BaseMoves.toxicspikes.condition!.onSwitchIn!.call(this, pokemon);
					},
				},
				ingrain: {
					onResidual(pokemon) {
						let denominator = this.field.isTerrain('grassyterrain')? 8 : 16
						this.damage(pokemon.baseMaxhp / denominator);
					},
				},
			},
			fieldAbilities: {
				toxicchain: {
					onSourceDamagingHit(damage, target, source, move) {
						if (!target.hasType(['Poison', 'Steel'])) {
							return BaseAbilities.toxicchain.onSourceDamagingHit!.call(this, damage, target, source, move);
						}
						if (!target.status && !target.hasAbility('shielddust') && !target.hasItem('covertcloak') && this.randomChance(3, 10)) {
							target.setStatus('tox', source, this.effect, true);
						}
					},
				},
				merciless: {
					onModifyCritRatio(critRatio, source, target) {
						if (target) return 5;
					},
				},
				toxicboost: {
					onBasePower(basePower, attacker, defender, move) {
						if (move.category === 'Physical' && (attacker.isGrounded() || attacker.status === 'psn' || attacker.status === 'tox')) {
							return this.chainModify(1.5);
						}
					},
				},
			},
			fieldType: 'Poison',
			naturePower: 'Acid Spray',
			secretPower: {chance: 30, status: 'psn'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (source.hasAbility('corrosion')) {
					this.chainModify(1.5);
				};
				if (['acid', 'acidspray', 'grassknot', 'snaptrap'].includes(move.id)) {
					this.hint('The corrosion strengthened the attack!');
					this.chainModify(2);
				};
				if (['appleacid', 'mudbomb', 'mudslap', 'mudshot', 'muddywater', 'smackdown', 'thousandarrows', 'whirlpool'].includes(move.id)) {
					this.hint('The corrosion strengthened the attack!');
					this.chainModify(1.5);
				};
				if (['seedflare'].includes(move.id)) {
					this.chainModify(1.3);
				};
			},
			onModifyMove(move, pokemon, target) {
				if (move.type === 'Grass' || ['appleacid', 'mudbomb', 'muddywater', 'mudshot', 'mudslap', 'smackdown', 'thousandarrows', 'whirlpool'].includes(move.id)) move.fieldType = 'Poison';
				if (['barbbarrage', 'venoshock'].includes(move.id)) move.onBasePower = function () { return this.chainModify(2); };
				if (move.id === 'venomdrench') move.onHit = function (target, source, move) {
					return !!this.boost({atk: -1, spa: -1, spe: -1}, target, source, move);
				};
				if (move.id === 'acidarmor') move.boosts = {def: 3};
				if (move.id === 'floralhealing') move.status = toID('psn');
				if (['poisonpowder', 'sleeppowder', 'stunspore', 'toxic'].includes(move.id)) move.accuracy = 100;
			},
			onAfterMove(source, target, move) {
				if (['seedflare', 'purify'].includes(move.id)) {
					this.hint('The polluted field was purified!');
					this.field.clearBattlefield();
					this.field.setTerrain('grassyterrain', source);
				}
			},
			onSwitchIn(pokemon) {
				if (!pokemon.hasType(['Poison', 'Steel']) && pokemon.isGrounded() && !pokemon.hasItem('heavydutyboots') &&
					!(pokemon.species.id === 'zangoose' && pokemon.hasItem('zangoosecrest')) &&
					!pokemon.hasAbility(['immunity', 'magicguard', 'pastelveil', 'poisonheal', 'toxicboost', 'wonderguard'])) {
					const typeMod = this.clampIntRange(pokemon.runEffectiveness(this.dex.getActiveMove('sludgebomb')), -6, 6);
					this.hint(`${pokemon.name} was seared by the corrosion!`)
					this.damage(pokemon.maxhp * (2 ** typeMod) / 4);
				}
			},
			onResidualOrder: 7,
			onResidual(target, source, effect) {
				if (target.isGrounded() && !['psn', 'tox'].includes(target.status) && (target.hasAbility('poisonheal') ||
					(target.species.id === 'zangoose' && target.hasItem('zangoosecrest')))) {
					this.hint(`${target.name} was healed by poison!`)
					this.heal(target.baseMaxhp / 8, target);
				}
				if (target.status === 'slp' && target.isGrounded() && !target.hasType(['Poison', 'Steel']) &&
					!(target.species.id === 'zangoose' && target.hasItem('zangoosecrest')) &&
					!target.hasAbility(['immunity', 'magicguard', 'pastelveil', 'poisonheal', 'toxicboost', 'wonderguard'])) {
					this.hint(`${target.name} is seared by the corrosion!`)
					this.damage(target.baseMaxhp / 16, target)
				};
				if (target.hasAbility('grasspelt')) {
					this.hint(`${target.name}'s Pelt was corroded!`)
					this.damage(target.baseMaxhp / 8, target);
				};
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Corrosive Field');
			},
		},
		target: "all",
		type: "Poison",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	desertfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Desert Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'desertfield',
		condition: {
			seed: {
				item: 'telluricseed',
				onUseItem(item, pokemon) {
					this.boost({def: 1, spd: 1, spe: 1});
					pokemon.addVolatile('partiallytrapped', pokemon, this.dex.getActiveMove('Sand Tomb'));
					if (pokemon.volatiles['partiallytrapped']) pokemon.volatiles['partiallytrapped'].duration = 5;
				},
			},
			fieldConditions: {
				arenitewall: {
					durationCallback(target, source, effect) {
						return 8;
					},
				},
				sunnyday: {
					durationCallback(source, effect) {
						return 8;
					},
				},
				sandstorm: {
					durationCallback(source, effect) {
						return 8;
					},
					onWeather(target) {
						let modifier = 8;
						this.damage(target.baseMaxhp / modifier);
					},
				},
			},
			fieldAbilities: {
				protosynthesis: {
					onWeatherChange(pokemon) {
						pokemon.addVolatile('protosynthesis');
					},
				},
				sandforce: {
					onBasePower(basePower, attacker, defender, move) {
						if (move.type === 'Rock' || move.type === 'Ground' || move.type === 'Steel') {
							this.debug('Sand Force boost');
							return this.chainModify([5325, 4096]);
						}
					},
				},
				sandrush: {
					onModifySpe(spe, pokemon) {
						return this.chainModify(2);
					},
				},
				sandveil: {
					onModifyAccuracy(accuracy) {
						if (typeof accuracy !== 'number') return;
						this.debug('Sand Veil - decreasing accuracy');
						return this.chainModify([3277, 4096]);
					},
				},
			},
			bindingDivisors: {sandtomb: 6},
			fieldType: 'Ground',
			naturePower: 'Sand Tomb',
			secretPower: {chance: 30, boosts: {accuracy: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onModifySpD(spd, pokemon) {
				if (pokemon.hasType('Ground')) return this.chainModify(1.5);
			},
			onBasePower(basePower, source, target, move) {
				if (move.type === 'Water' && !['hydrosteam', 'scald', 'steameruption'].includes(move.id) && source.isGrounded()) {
					this.hint('The desert softened the attack...');
					this.chainModify(0.5);
				};
				if (move.type === 'Electric' && target.isGrounded()) {
					this.hint('The desert softened the attack...');
					this.chainModify(0.5);
				};
				if (['burnup', 'dig', 'needlearm', 'heatwave', 'hydrosteam', 'pinmissile', 'sandtomb', 'sandsearstorm', 'scald', 'scorchingsands', 'searingsunrazesmash', 'solarbeam', 'solarblade', 'steameruption', 'thousandwaves', 'bonemerang', 'boneclub', 'bonerush', 'shadowbone'].includes(move.id)) {
					if (['bonemerang', 'boneclub', 'bonerush', 'shadowbone'].includes(move.id)) {
						this.hint('The lifeless desert strengthened the attack!')
					} else {
						this.hint('The desert strengthened the attack!');
					}
					this.chainModify(1.5);
				};
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'arenitewall') move.onTry = undefined;
				if (move.id === 'sandattack') move.boosts = {accuracy: -2};
				if (move.id === 'shoreup') { // Heals 66%
					move.onHit = function (pokemon) {
						const success = !!this.heal(this.modify(pokemon.maxhp, 0.667));
						if (!success) {
							this.add('-fail', pokemon, 'heal');
							return this.NOT_FAIL;
						}
						return success;
					}
				}
			},
			onTryMove(source, target, move) {
				if (['aquaring', 'lifedew', 'soak'].includes(move.id)) {
					this.add('-fail', source,);
					this.attrLastMove('[still]');
					this.hint(`The desert is too dry...`)
					return null;
				}
			},
			onChargeMove(pokemon, target, move) {
				if (move.id === 'dig') {
					this.attrLastMove('[still]');
					this.addMove('-anim', pokemon, move.name, target);
					return false; // skip charge turn
				}
			},
			onTryHit(target, source, move) {
				if (target !== source && move.type === 'Water' && target.hasType(['Grass', 'Water']) &&
					this.field.isWeather(['sunnyday', 'desolateland']) && !target.hasItem('utilityumbrella')) {
					if (!this.heal(target.baseMaxhp / 4, target)) this.add('-immune', target, '[from] field: Desert Field');
					return null;
				}
			},
			onDamagingHit(damage, target, source, move) {
				if (target.hasAbility('sandspit')) {
					for (const pokemon of this.getAllActive()) {
						if (!pokemon.isSemiInvulnerable() && !pokemon.volatiles['commanding']) this.boost({accuracy: -1}, pokemon, null);
					}
				}
			},
			onWeather(target, source, effect) {
				if ((effect.id === 'sunnyday' || effect.id === 'desolateland') && target.hasType(['Grass', 'Water']) && !target.hasItem('utilityumbrella') && !target.hasAbility(['solarpower', 'chlorophyll', 'megasol'])) {
					this.hint(`${target.name} was hurt by the sunlight!`)
					this.damage(target.baseMaxhp / 8, target, target);
				};
			},
			onResidualOrder: 7,
			onResidual(target, source, effect) {
				if (target.hasAbility('eartheater')) this.heal(target.baseMaxhp / 16, target);
				if (target.hasAbility('dryskin')) this.damage(target.baseMaxhp / 8, target);
				if (target.hasAbility('wanderingspirit')) this.boost({spe: -1});
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Desert Field');
			},
		},
		target: "all",
		type: "Ground",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	rockyfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Rocky Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'rockyfield',
		condition: {
			seed: {
				item: 'telluricseed',
				onUseItem(item, pokemon) {
					this.boost({def: 1, spd: 1});
					const typeMod = this.clampIntRange(pokemon.runEffectiveness(this.dex.getActiveMove('stealthrock')), -6, 6);
					this.damage(pokemon.maxhp * (2 ** typeMod) / 4);
				},
			},
			fieldConditions: {
				stealthrock: {
					onSwitchIn(pokemon) {
						if (pokemon.hasItem('heavydutyboots')) return;
						const effectiveness = this.dex.getEffectiveness('Rock', pokemon);
						this.damage(pokemon.maxhp * (2 ** effectiveness) / 4, pokemon);
						return;
					},
				},
				arenitewall: {
					durationCallback(target, source, effect) {
						return 8;
					},
				},
			},
			fieldAbilities: {
				rockypayload: {
					onModifyAtk(stat, attacker, defender, move) {
						if (move.type === 'Rock') return this.chainModify(2);
					},
					onModifySpA(stat, attacker, defender, move) {
						if (move.type === 'Rock') return this.chainModify(2);
					},
				},
				coalfurnace: {
					onResidual(pokemon) {
						pokemon.addVolatile('coalfurnace');
						this.boost({spe: 1}, pokemon);
					},
				},
			},
			afterMiss(pokemon, target, move) {
				if (move.ohko || move.category !== 'Physical' || !move.flags.contact || pokemon.hasAbility('rockhead')) return;
				this.hint(`${pokemon.name} hit a rock instead!`);
				pokemon.damage(pokemon.baseMaxhp * (pokemon.hasAbility('gorillatactics') ? 2 : 1) / 8, pokemon);
			},
			fieldType: 'Rock',
			naturePower: 'Rock Smash',
			secretPower: {chance: 30, volatileStatus: 'flinch'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.id === 'rocksmash') this.chainModify(2);
				if (move.type === 'Rock') {
					this.hint('The field strengthened the attack!');
					this.chainModify(1.5);
				};
				if (move.id === 'rocksmah') {
					this.hint("SMASH'D!");
					this.chainModify(2);
				};
				if (['accelerock', 'bulldoze', 'earthquake', 'magnitude', 'rockclimb', 'strength'].includes(move.id)) {
					this.hint('The rocks strengthened the attack!');
					this.chainModify(1.5);
				}
			},
			onModifyMove(move, pokemon, target) {
				if (['bulldoze', 'earthquake', 'magnitude', 'rockclimb', 'strength'].includes(move.id)) move.fieldType = 'Rock';
				if (move.id === 'arenitewall') move.onTry = undefined;
				if (move.id === 'rockpolish') move.boosts = {spe: 3};
			},
			onTryAddVolatile(status, pokemon) {
				if (pokemon.boosts['def'] > 0 && status.id === 'flinch') return null;
			},
			onTryHit(pokemon, target, move) {
				if (move.flags['bullet'] && !target.hasAbility('hotshot') && (pokemon.boosts['def'] > 0 || pokemon.volatiles['substitute'])) {
					this.add('-immune', pokemon, '[from] field: Rocky Field');
					return null;
				}
			},
			onFlinch(pokemon) {
				if (!pokemon.hasAbility(['steadfast', 'sturdy'])) {
					this.hint(`${pokemon.name} was knocked into a rock!`)
					this.damage(pokemon.baseMaxhp / 4, pokemon);
				}
			},
			onModifyAccuracyPriority: -1,
			onModifyAccuracy(accuracy, target, source, move) {
				if (source.hasAbility('longreach')) {
					return this.chainModify(0.9);
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Rocky Field');
			},
		},
		target: "all",
		type: "Rock",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	forestfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Forest Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'forestfield',
		condition: {
			seed: {
				item: 'telluricseed',
				onUseItem(item, pokemon) {
					pokemon.addVolatile('spikyshield');
				},
			},
			fieldMoves: {
				bloomdoom: {
					onHit: null,
				},
			},
			fieldConditions: {
				grassyterrain: {
					durationCallback(source, target, effect) {
						return effect?.id === 'bloomdoom' && !source?.hasItem('everstone') ? 3 : 8;
					},
				},
				ingrain: {
					onResidual(pokemon) {
						const denominator = 8
						this.heal(pokemon.baseMaxhp / denominator);
					},
				},
			},
			fieldAbilities: {
				leafguard: {
					onSetStatus(status, target, source, effect) {
						if ((effect as Move)?.status) {
							this.add('-immune', target, '[from] ability: Leaf Guard');
						}
						return false;
					},
					onTryAddVolatile(status, target) {
						if (status.id !== 'yawn') return;
						this.add('-immune', target, '[from] ability: Leaf Guard');
						return null;
					},
				},
				overgrow: {
					onModifyAtk(atk, attacker, defender, move) {
						if (move.type === 'Grass') {
							this.debug('Overgrow boost');
							let modifier = 1.5;
							return this.chainModify(modifier);
						}
					},
					onModifySpA(atk, attacker, defender, move) {
						if (move.type === 'Grass') {
							this.debug('Overgrow boost');
							let modifier = 1.5;
							return this.chainModify(modifier);
						}
					},
				},
				effectspore: {
					onDamagingHit(damage, target, source, move) {
						if (this.checkMoveMakesContact(move, source, target) && !source.status && source.runStatusImmunity('powder')) {
							let chance = 50;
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
				swarm: {
					onModifyAtk(atk, attacker, defender, move) {
						if (move?.type !== 'Bug') return;
						this.debug('Swarm boost');
						let modifier = 1.5;
						return this.chainModify(modifier);
					},
					onModifySpA(atk, attacker, defender, move) {
						if (move?.type !== 'Bug') return;
						this.debug('Swarm boost');
						let modifier = 1.5;
						return this.chainModify(modifier);
					},
				},
				grasspelt: {
					onModifyDef(pokemon) {
						return this.chainModify(1.5);
					},
				},
				junglebeat: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.flags.sound) return this.chainModify(1.5);
					},
				},
				wildfire: {
					onResidual(pokemon) {
						for (const foe of pokemon.foes()) {
							if (foe.hasType('Fire')) continue;
							this.damage(foe.baseMaxhp / 6, foe, pokemon);
						}
					},
				},
			},
			statusShields: ['silktrap'],
			bindingDivisors: {infestation: 6},
			fieldType: 'Bug',
			naturePower: 'Wood Hammer',
			secretPower: {chance: 30, status: 'slp'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.id === 'branchpoke') this.chainModify(1.5);
				if (move.type === 'Grass') {
					this.hint('The forestry strengthened the attack!');
					this.chainModify(1.5);
				};
				if (move.type === 'Bug' && move.category === 'Special') {
					this.hint('The attack sprads through the forest!');
					this.chainModify(1.5);
				};
				if (move.id === 'cut') {
					this.hint('A tree slammed down!');
					this.chainModify(2);
				};
				if (['aircutter', 'airslash', 'breakingswipe', 'furycutter', 'galestrike', 'psychocut', 'slash'].includes(move.id)) {
					this.hint('A tree slammed down!');
					this.chainModify(1.5);
				};
				if (move.id === 'attackorder') {
					this.hint("They're coming out of the woodwork!");
					this.chainModify(1.5);
				};
				if (move.id === 'electroweb') {
					this.hint('Gossamer and arbor strengthened the attack!');
					this.chainModify(1.5);
				};
				if (move.id === 'gravapple') {
					this.hint('the apple did not fall far from the tree.');
					this.chainModify(1.5);
				};
				if (['surf', 'muddywater'].includes(move.id)) {
					this.hint('The forest softened the attack...');
					this.chainModify(0.5);
				};
				if ((move.id === 'surf' && this.field.battlefieldState.flooding >= 2) || (move.id  === 'muddywater' && this.field.battlefieldState.flooding >= 1)) {
					this.hint('The ground became waterlogged...')
					this.chainModify(1.3);
				};
			},
			onModifyMove(move, pokemon, target) {
				if (['cut', 'aircutter', 'airslash', 'breakingswipe', 'furycutter', 'galestrike', 'psychocut', 'slash'].includes(move.id)) move.fieldType = 'Grass';
				if (move.id === 'naturesmadness') move.damageCallback = function (pokemon, target) {
					return this.clampIntRange(Math.floor(target.getUndynamaxedHP()*3 / 4), 1);
				};
				if (move.id === 'growth') move.boosts = {atk: 2, spa: 2};
				if (move.id === 'junglehealing') move.onHit = function (target) {
					const healed = this.heal(Math.round(target.maxhp * 0.33), target);
					return target.cureStatus() || !!healed;
				};
				if (move.id === 'defendorder') move.boosts = {def: 2, spd: 2};
				if (move.id === 'forestscurse') move.volatileStatus = 'curse';
				if (move.id === 'healorder') move.heal = [66, 100];
				if (move.id === 'strengthsap') move.onHit = function (target, source) {
					if (target.boosts.atk === -6) return false;
					const atk = target.getStat('atk', false, true);
					const success = this.boost({ atk: -1 }, target, source, null, false, true);
					return !!(this.heal(Math.floor(atk*1.3), source, target) || success);
				}
			},
			onTryBoost(boost, target, source, effect) {
				if (effect && effect.id === 'stickyweb') {
					boost['spe'] = -2;
				}
			},
			onResidualOrder: 5,
			onResidual(target, source, effect) {
				if (target.hasAbility('sapsipper')) {
					this.hint(`${target.name} drank tree sap to recover!`);
					this.heal(target.baseMaxhp / 16, target);
				}
			},
			onFieldStart() {
				this.field.battlefieldState.flooding = 0;
			},
			onAfterMove(source, target, move) {
				if (!source.moveThisTurnResult) return;
				if (move.id === 'surf') this.field.battlefieldState.flooding += 1;
				if (move.id === 'muddywater') this.field.battlefieldState.flooding += 2;
				if (this.field.battlefieldState.flooding >= 3) {
					this.hint('The forest became marshy!')
					this.field.setBattlefield('swampfield');
				}
			},
			onDamage(damage, target, source, effect) {
				if (effect.id === 'recoil' && this.activeMove?.id === 'chloroblast') return Math.round(target.maxhp / 4);
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Forest Field');
			},
		},
		target: "all",
		type: "Grass",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	volcanictopfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Volcanic Top Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'volcanictopfield',
		condition: {
			seed: {
				item: 'telluricseed',
				onUseItem(item, pokemon) {
					this.boost({def: 1});
					pokemon.addVolatile('shelltrap', pokemon, item);
				},
			},
			fieldConditions: {
				shelltrap: {
					onHit(pokemon, source, move) {
						if (pokemon.isAlly(source) || move.category !== 'Physical') return;
						this.effectState.gotHit = true;
						const action = this.queue.willMove(pokemon);
						if (action?.move.id === 'shelltrap') this.queue.prioritizeAction(action);
						else if (this.effectState.sourceEffect?.id === 'telluricseed') this.effectState.triggered = true;
					},
					onAnyAfterMove() {
						const pokemon = this.effectState.target;
						if (!this.effectState.triggered || !pokemon.hp) return;
						this.actions.useMove('shelltrap', pokemon, {sourceEffect: this.effectState.sourceEffect});
						pokemon.removeVolatile('shelltrap');
					},
				},
				tailwind: {
					durationCallback(target, source, effect) {
						this.field.setWeather('deltastream');
						return 6;
					},
					onSideEnd(side) {
						if (this.field.isWeather('deltastream')) this.field.clearWeather();
						this.add('-sideend', side, 'move: Tailwind');
					},
				},
			},
			fieldAbilities: {
				galewings: {
					onModifyPriority(priority, pokemon, target, move) {
						if (move.type === 'Flying' && (pokemon.hp === pokemon.maxhp || this.field.isWeather('deltastream'))) return priority + 1;
					},
				},
				firemane: {
					onModifyAtk(stat, attacker, defender, move) {
						if (move.type === 'Fire') return this.chainModify(2);
					},
					onModifySpA(stat, attacker, defender, move) {
						if (move.type === 'Fire') return this.chainModify(2);
					},
				},
				rockypayload: {
					onModifyAtk(stat, attacker, defender, move) {
						if (move.type === 'Rock') return this.chainModify(2);
					},
					onModifySpA(stat, attacker, defender, move) {
						if (move.type === 'Rock') return this.chainModify(2);
					},
				},
				blaze: {
					onModifyAtk(atk, attacker, defender, move) {
						if (move.type === 'Fire' && (attacker.hp <= attacker.maxhp / 3 || attacker.abilityState.blaze)) return this.chainModify(1.5);
					},
					onModifySpA(spa, attacker, defender, move) {
						if (move.type === 'Fire' && (attacker.hp <= attacker.maxhp / 3 || attacker.abilityState.blaze)) return this.chainModify(1.5);
					},
				},
				iceface: {
					onSwitchIn(pokemon) {
						this.add('-activate', pokemon, 'ability: Ice Face');
						this.effectState.busted = true;
					},
				},
				coalfurnace: {
					onResidual(pokemon) {
						pokemon.addVolatile('coalfurnace');
						this.boost({spe: 1}, pokemon);
					},
				},
			},
			fieldType: 'Fire',
			naturePower: 'Eruption',
			secretPower: {chance: 30, status: 'brn'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (this.field.isWeather('deltastream') && (move.flags.wind || (move.type === 'Flying' && move.category === 'Special'))) this.chainModify(1.5);
				if (move.type === 'Rock') this.chainModify(1.5);
				if (source.hasAbility('longreach')) this.chainModify(1.5);
				if (move.type === 'Fire') {
					this.hint('The attack was super-heated');
					this.chainModify(1.5);
				};
				if (move.type === 'Flying') {
					this.hint('The mountain strengthened the attack!!');
					this.chainModify(1.5);
				};
				if (move.type === 'Ice') {
					this.hint('The extreme heat softened the attack...');
					this.chainModify(0.5);
				};
				if (move.type === 'Water' && !['scald', 'hydrosteam', 'steameruption'].includes(move.id)) {
					this.hint('The extreme heat softened the attack...');
					this.chainModify(0.9);
				};
				if (['clearsmog', 'gust', 'icywind', 'ominouswind', 'precipiceblades', 'razorwind', 'silverwind', 'smog', 'twister'].includes(move.id)) {
					this.hint('The field super-heated the attack!');
					this.chainModify(1.5);
				};
				if (move.id === 'thunder') {
					this.hint('The field powers up the attack!');
					this.chainModify(1.5);
				};
				if (move.id === 'infernalparade') {
					this.hint('The field powers up the flaming attacks!');
					this.chainModify(1.5);
				};
				if (['scald', 'hydrosteam', 'steameruption'].includes(move.id)) {
					this.hint('The field super-heated the attack!');
					this.chainModify(1.5);
				};
				if (['eruption', 'heatwave', 'lavaplume', 'magmadrift', 'magmastorm'].includes(move.id)) {
					this.hint('The field powers up the flaming attacks!');
					this.chainModify(1.2);
				};
				if (['hydropump', 'hydrovortex', 'muddywater', 'oceanicoperetta', 'sparklingaria', 'surf', 'waterpledge', 'waterspout', 'watersport'].includes(move.id)) {
					this.hint('Steam shot up from the field!');
					this.chainModify(0.5);
				};
				if (['bounce', 'fly', 'blizzard', 'glaciate', 'subzeroslammer'].includes(move.id)) {
					this.chainModify(1.3)
				};
			},
			onModifyMove(move, pokemon, target) {
				if (move.type === 'Rock' || ['clearsmog', 'gust', 'icywind', 'ominouswind', 'precipiceblades', 'razorwind', 'silverwind', 'smog', 'twister',
					'dig', 'dive', 'eggbomb', 'explosion', 'magnetbomb', 'seismictoss', 'selfdestruct'].includes(move.id)) move.fieldType = 'Fire';
				if (move.id === 'thunder') move.accuracy = true;
				if (move.id === 'poisongas') move.status = toID('tox');
				if (move.id === 'smokescreen') move.boosts = {accuracy: -2};
			},
			onTryHit(target, source, move) {
				if (target !== source && (move.type === 'Fire' || move.fieldType === 'Fire') && target.hasAbility('magmaarmor') && !this.suppressingAbility(target)) {
					this.add('-immune', target, '[from] ability: Magma Armor');
					return null;
				}
			},
			onAfterMove(source, target, move) {
				if (['bulldoze', 'earthquake', 'earthpower', 'eruption', 'feverpitch', 'lavaplume', 'magmadrift', 'magnitude', 'precipiceblades'].includes(move.id)) {
					this.hint('The volcano is going to erupt!');
					this.field.battlefieldState.erupt = true;
				};
				if (['hydropump', 'hydrovortex', 'muddywater', 'oceanicoperetta', 'sparklingaria', 'surf', 'waterpledge', 'waterspout', 'watersport'].includes(move.id)) {
					for (const poke of this.getAllActive()) {
						this.boost({accuracy: -1}, poke);
					}
				};
				if (['outrage', 'petaldance', 'thrash'].includes(move.id) && source.volatiles['lockedmove']) {
					source.removeVolatile('lockedmove');
				};
				if (source.moveThisTurnResult && ['bounce', 'fly'].includes(move.id)) {
					this.hint('The battle was taken to the skies!');
					this.field.setBattlefield('skyfield');
				};
				if (['blizzard', 'glaciate', 'subzeroslammer'].includes(move.id)){
					this.hint('The field cooled off!');
					this.field.setBattlefield('mountainfield');
				};
			},
			onTryAddVolatile(status, target, source, effect) {
				if (effect?.effectType === 'Move' && effect.id === 'ragingfury' && status.id === 'confusion') {
					return null
				}
			},
			onDamage(damage, target, source, effect) {
				if (effect && effect.id === 'stealthrock') {
					const typeMod = this.dex.getEffectiveness('Fire', target);
					return Math.floor(target.maxhp * (2 ** typeMod) / 8);
				}
			},
			onFieldResidual() {
				if (this.field.battlefieldState.erupt) {
					for (const poke of this.getAllActive()) {
						if (!poke.hasType('Fire') && !poke.side.sideConditions['arenitewall'] && !poke.side.sideConditions['wideguard'] &&
							!poke.volatiles['aquaring'] && !poke.hasAbility(['battlearmor', 'blaze', 'flareboost', 'flamebody', 'flashfire',
								'magicguard', 'magmaarmor', 'prismarmor', 'shellarmor', 'solidrock', 'sturdy', 'waterbubble', 'wonderguard'])) {
							const typeMod = this.dex.getEffectiveness('Fire', poke);
							let modifier = poke.volatiles['tarshot'] ? 2 : 1;
							if (poke.hasAbility('thickfat')) modifier /= 2;
							this.hint(`${poke.name} is hurt by the eruption!`);
							this.damage(poke.maxhp * (2 ** typeMod) * modifier / 8, poke);
							if (!poke.hp) continue;
						}
						if (poke.hasAbility('blaze') && !poke.abilityState.blaze) {
							poke.abilityState.blaze = true;
							this.add('-start', poke, 'ability: Blaze');
						}
						if (poke.hasAbility('flareboost')) this.boost({spa: 1}, poke);
						if (poke.hasAbility('flashfire')) poke.addVolatile('flashfire');
						if (poke.hasAbility('magmaarmor')) this.boost({def: 1, spd: 1}, poke);

						if (poke.status === 'slp' && !poke.hasAbility('soundproof')) {
							this.hint(`${poke.name} woke up due to the eruption!`);
							poke.cureStatus();
						}
						if (poke.hp && poke.removeVolatile('leechseed')) {
							this.hint(`${poke.name}'s Leech Seed burned away in the eruption!`)
							this.add('-end', poke, 'Leech Seed');
						}
						const sideConditions = ['spikes', 'toxicspikes', 'stealthrock', 'stickyweb', 'gmaxsteelsurge', 'livewire', 'permafrost', 'hotcoals'];
						for (const condition of sideConditions) {
							if (poke.hp && poke.side.removeSideCondition(condition)) {
								this.add('-sideend', poke.side, this.dex.conditions.get(condition).name);
							}
						}
						if (poke.hp && poke.volatiles['partiallytrapped']) {
							poke.removeVolatile('partiallytrapped');
						}
					}
					this.field.battlefieldState.erupt = false;
				}
			},
			onWeather(target, source, effect) {
				if (effect.id === 'desolateland') this.field.battlefieldState.erupt = true;
			},
			onResidualOrder: 5,
			onResidual(target, source, effect) {
				if (this.field.isWeather('deltastream')) {
					if (target.hasAbility('windrider')) this.boost({atk: 1}, target);
					if (target.hasAbility('windpower')) target.addVolatile('charge');
				}
				if (target.hasAbility('steamengine')) this.boost({spe: 1});
				if (target.lastMoveUsed?.id === 'burnup' && target.hasType('???')) {
					target.setType(target.getTypes(true).map(type => type === '???' ? 'Fire' : type));
					this.add('-start', target, 'typechange', target.getTypes().join('/'), '[from] field: Volcanic Field');
				}
			},
			onSetWeather(target, source, weather) {
				if (['hail', 'snowscape'].includes(weather.id)) return false;
			},
			onFieldStart() {
				this.field.battlefieldState.erupt = false;
				if (this.field.isWeather(['hail', 'snowscape', 'sleet'])) {
					this.hint('The hail melted away.');
					this.field.clearWeather();
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Volcanic Top Field');
			},
		},
		target: "all",
		type: "Fire",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	wastelandfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Wasteland Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'wastelandfield',
		condition: {
			seed: {
				item: 'telluricseed',
				onUseItem(item, pokemon) {
					this.boost({atk: 1, spa: 1});
					for (const side of this.sides) {
						side.addSideCondition('stealthrock');
					};
				},
			},
			fieldConditions: {
				spikes: {
					onSwitchIn: null,
				},
				toxicspikes: {
					onSwitchIn: null,
				},
				stealthrock: {
					onSwitchIn: null,
				},
				stickyweb: {
					onSwitchIn: null,
				},
				leechseed: {
					onResidual(pokemon) {
						const target = this.getAtSlot(pokemon.volatiles['leechseed'].sourceSlot);
						if (!target || target.fainted || target.hp <= 0) {
							this.debug('Nothing to leech into');
							return;
						}
						let modifier = 2;
						var damage = this.damage(pokemon.baseMaxhp * modifier / 8, pokemon, target);
						if (damage) {
							this.heal(damage, target, pokemon);
						}
					},
				},
			},
			fieldAbilities: {
				merciless: {
					onModifyCritRatio(critRatio, source, target) {
						if (target) return 5;
					},
				},
				toxicboost: {
					onBasePower(basePower, attacker, defender, move) {
						if (move.category === 'Physical' && (attacker.isGrounded() || attacker.status === 'psn' || attacker.status === 'tox')) {
							return this.chainModify(1.5);
						}
					},
				},
				gooey: {
					onDamagingHit(damage, target, source, move) {
						if (this.checkMoveMakesContact(move, source, target, true)) {
							this.add('-ability', target, 'Gooey');
							let boostVal = -1;
							source.trySetStatus('psn', target)
							this.boost({spe: boostVal}, source, target, null, true);
						}
					},
				},
				liquidooze: {
					onSourceTryHeal(damage, target, source, effect) {
						this.debug("Heal is occurring: " + target + " <- " + source + " :: " + effect.id);
						const canOoze = ['drain', 'leechseed', 'strengthsap'];
						if (canOoze.includes(effect.id)) {
							const damageMod = 2;
							this.damage(damage*damageMod);
							return 0;
						}
					},
				},
				stench: {
					onModifyMove(move) {
						if (move.category !== "Status") {
							this.debug('Adding Stench flinch');
							if (!move.secondaries) move.secondaries = [];
							for (const secondary of move.secondaries) {
								if (secondary.volatileStatus === 'flinch') return;
							}
							const chanceMod = 2
							move.secondaries.push({
								chance: 10*chanceMod,
								volatileStatus: 'flinch',
							});
						}
					},
				},
				effectspore: {
					onDamagingHit(damage, target, source, move) {
						if (this.checkMoveMakesContact(move, source, target) && !source.status && source.runStatusImmunity('powder')) {
							let chance = 50;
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
				poisonpoint: {
					onDamagingHit(damage, target, source, move) {
						if (this.checkMoveMakesContact(move, source, target)) {
							if (this.randomChance(6, 10)) {
								source.trySetStatus('psn', target);
							}
						}
					},
				},
			},
			fieldType: 'Poison',
			naturePower: 'Gunk Shot',
			secretPower() {
				return {chance: 30, status: this.sample(['psn', 'par', 'frz', 'brn'])};
			},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.id === 'spitup') {
					this.hint('BLEAAARGGGGH!');
					this.chainModify(2);
				};
				if (['mudbomb', 'mudshot', 'mudslap'].includes(move.id)) {
					this.hint('The waste was added to the attack!');
					this.chainModify(1.5);
				};
				if (['powerwhip', 'vinewhip'].includes(move.id)) {
					this.hint('Do it for the vine!');
					this.chainModify(1.5);
				};
				if (['gunkshot', 'octazooka', 'sludge', 'sludgebomb', 'sludgewave'].includes(move.id)) {
					this.hint('The waste joined the attack!');
					this.chainModify(1.2);
				};
				if (['bulldoze', 'earthquake', 'magnitude'].includes(move.id)) {
					this.hint('Wibble-wibble wobble-wobb...');
					this.chainModify(0.25);
				};
			},
			onModifyMove(move, pokemon, target) {
				if (['mudbomb', 'mudshot', 'mudslap'].includes(move.id)) move.fieldType = 'Poison';
				if (['barbbarrage', 'venoshock'].includes(move.id)) move.onBasePower = function () { return this.chainModify(2); };
				if (move.id === 'venomdrench') move.onHit = function (target, source, move) {
					return !!this.boost({atk: -1, spa: -1, spe: -1}, target, source, move);
				};
				if (['aciddownpour', 'octazooka', 'gunkshot', 'sludge', 'sludgebomb', 'sludgewave'].includes(move.id)) {
					move.secondaries = [{
						chance: move.id === 'aciddownpour' ? 100 : move.id === 'octazooka' ? 50 : move.id === 'sludgewave' ? 10 : 30,
						onHit(target, source) {
							if (target.hasAbility(['poisonheal', 'toxicboost']) || (target.species.id === 'zangoose' && target.hasItem('zangoosecrest')) ||
								(target.hasType(['Poison', 'Steel']) && !source.hasAbility('corrosion')) || (target.hasAbility('immunity') && !this.suppressingAbility(target))) {
								target.trySetStatus('psn', source);
							} else {
								target.trySetStatus(this.sample(['brn', 'frz', 'par', 'psn']), source);
							}
						},
					}];
				}
				if (move.id === 'direclaw') move.secondaries = [{
					chance: 100,
					onHit(target, source) {
						const result = this.random(3);
						if (result === 0) {
							target.trySetStatus('psn', source);
						} else if (result === 1) {
							target.trySetStatus('par', source);
						} else {
							target.trySetStatus('slp', source);
						}
					},
				}];
				if (move.id === 'swallow') move.onHit = function (pokemon) {
					const layers = pokemon.volatiles['stockpile']?.layers || 1;
					const healAmount = [0.25, 0.5, 1];
					if (layers === 3 && pokemon.status) pokemon.cureStatus();
					const success = !!this.heal(this.modify(pokemon.maxhp, healAmount[layers - 1])*2);
					if (!success) this.add('-fail', pokemon, 'heal');
					pokemon.removeVolatile('stockpile');
					return success || this.NOT_FAIL;
				}
			},
			onDamagingHit(damage, target, source, move) {
				if (source.hasAbility('corrosion') && this.randomChance(1, 10)) {
					target.trySetStatus(this.sample(['brn', 'psn', 'par', 'frz']), source, move);
				}
			},
			onFieldStart() {
				this.field.battlefieldState.tidyUp = 0;
			},
			onAfterMove(source, target, move) {
				if (move.id === 'tidyup' && source.moveThisTurnResult && ++this.field.battlefieldState.tidyUp >= 3) this.field.clearBattlefield();
			},
			onResidualOrder: 6,
			onResidual(target, source, effect) {
				if (target.isGrounded() && !['psn', 'tox'].includes(target.status) && (target.hasAbility('poisonheal') ||
					(target.species.id === 'zangoose' && target.hasItem('zangoosecrest')))) {
					this.hint(`${target.name} was healed by poison!`);
					this.heal(target.baseMaxhp / 8);
				}
				const side = target.side;
				for (const hazard of ['spikes', 'stealthrock', 'stickyweb', 'toxicspikes']) {
					const state = side.sideConditions[hazard];
					if (!state) continue;
					side.removeSideCondition(hazard);
					this.add('-sideend', side, 'move: ' + this.dex.moves.get(hazard).name);
					for (const pokemon of side.active) {
						if (!pokemon?.hp || pokemon.isSemiInvulnerable() || pokemon.hasAbility('magicguard')) continue;
						if (hazard === 'stealthrock') {
							this.damage(pokemon.maxhp * (2 ** this.dex.getEffectiveness('Rock', pokemon)) / 4, pokemon);
						} else if (hazard === 'stickyweb') {
							if (!pokemon.hasAbility('mirrorarmor')) this.boost({spe: -4}, pokemon, pokemon);
						} else if (pokemon.isGrounded()) {
							if (hazard === 'spikes') this.damage(pokemon.maxhp * state.layers / 3, pokemon);
							if (hazard === 'toxicspikes' && !pokemon.hasType(['Steel', 'Poison'])) {
								pokemon.trySetStatus(state.layers === 2 ? 'tox' : 'psn', state.source);
								this.damage(pokemon.maxhp * state.layers / 8, pokemon);
							}
						}
					}
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Wasteland Field');
			},
		},
		target: "all",
		type: "Poison",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	beachfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Beach Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'beachfield',
		condition: {
			seed: {
				item: 'telluricseed',
				onUseItem(item, pokemon) {
					pokemon.addVolatile('focusenergy');
				},
			},
			fieldItems: {
				torterracrest: {
					onAfterMoveSecondarySelf(pokemon, target, move) {
						if (pokemon.species.id === 'torterra' && move.totalDamage && !pokemon.forceSwitchFlag) {
							this.heal(move.totalDamage / 4, pokemon);
						}
					},
				},
				shellbell: {
					onAfterMoveSecondarySelf(pokemon, target, move) {
						let modifier = 2;
						if (move.totalDamage && !pokemon.forceSwitchFlag) {
							this.heal(move.totalDamage * modifier / 8, pokemon);
						}
					},
				},
			},
			fieldConditions: {
				arenitewall: {
					durationCallback(target, source, effect) {
						return 8;
					},
				},
				partiallytrapped: {
					onResidual(pokemon) {
						const source = this.effectState.source;

						const gmaxEffect = ['gmaxcentiferno', 'gmaxsandblast'].includes(this.effectState.sourceEffect.id);
						if (source && (!source.isActive || source.hp <= 0 || !source.activeTurns) && !gmaxEffect) {
							delete pokemon.volatiles['partiallytrapped'];
							this.add('-end', pokemon, this.effectState.sourceEffect, '[partiallytrapped]', '[silent]');
							return;
						}
						this.damage(pokemon.baseMaxhp / this.effectState.boundDivisor);
						if (this.effectState.sourceEffect.id === 'sandtomb') this.boost({accuracy: -1});
					},
				},
				sandstorm: {
					durationCallback(source, effect) {
						return 8;
					},
				},
			},
			fieldAbilities: {
				zenmode: {
					onResidual(pokemon) {
						if (pokemon.baseSpecies.name === 'Darmanitan' && pokemon.hasItem('darmanitancrest')) return;
						if (pokemon.baseSpecies.baseSpecies !== 'Darmanitan' || pokemon.transformed) {
							return;
						}
						if (!['Zen', 'Galar-Zen'].includes(pokemon.species.forme)) {
							pokemon.addVolatile('zenmode');
						} else {
							if (pokemon.hp > pokemon.maxhp / 2 && ['Zen', 'Galar-Zen'].includes(pokemon.species.forme)) {
							pokemon.addVolatile('zenmode');
							pokemon.removeVolatile('zenmode');
						}
						}
					},
				},
				sandforce: {
					onBasePower(basePower, attacker, defender, move) {
						if (move.type === 'Rock' || move.type === 'Ground' || move.type === 'Steel') {
							this.debug('Sand Force boost');
							return this.chainModify([5325, 4096]);
						}
					},
				},
				sandrush: {
					onModifySpe(spe, pokemon) {
						return this.chainModify(2);
					},
				},
				sandveil: {
					onModifyAccuracy(accuracy) {
						if (typeof accuracy !== 'number') return;
						this.debug('Sand Veil - decreasing accuracy');
						return this.chainModify([3277, 4096]);
					},
				},
				chifocus: {
					onAllyModifyCritRatio(ratio, pokemon) {
						if (pokemon.alliesAndSelf().find(ally => ally.hasAbility('chifocus')) === this.effectState.target) return ratio + 3;
					},
				},
			},
			fieldType: 'Ground',
			naturePower: 'Meditate',
			secretPower: {chance: 30, boosts: {accuracy: -1}},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.id === 'mudbarrage') this.chainModify(2);
				if (move.id === 'zenheadbutt') this.chainModify(1.3);
				if (['mudbomb', 'mudshot', 'mudslap', 'sandtomb'].includes(move.id)) {
					this.hint('Sand mixed into the attack!');
					this.chainModify(2);
				};
				if (move.id === 'strength') {
					this.hint('...And with pure focus!');
					this.chainModify(1.5);
				};
				if (['brine', 'clangoroussoulblaze', 'crabhammer', 'hiddenpower', 'landswrath', 'muddywater', 'razorshell', 'sandsearstorm', 'scorchingsands', 'shellsidearm', 'shelltrap', 'smellingsalts', 'surf', 'thousandwaves', 'wavecrash'].includes(move.id)) {
					this.hint('The salty sea strengthened the attack!');
					this.chainModify(1.5); 
				};
				if (['aurasphere', 'focusblast', 'focuspunch', 'storedpower', 'zenehadbutt'].includes(move.id)) {
					this.hint('...And with full focus...!');
					this.chainModify(1.3);
				};
				if (move.id === 'psychic') {
					this.hint('...And with focus...!');
					this.chainModify(1.2);
				}
			},
			onAccuracy(accuracy, target, source, move) {
				if (typeof accuracy !== 'number' || move.ohko || target.hasAbility(['asoneglastrier', 'asonespectrier', 'unnerve'])) return;
				if (source.hasAbility(['innerfocus', 'owntempo', 'purepower', 'sandveil', 'stalwart', 'steadfast'])) {
					if (target.hasAbility('wonderskin') && move.category === 'Status' && move.accuracy !== true) return Math.min(move.accuracy, 50);
					return move.accuracy;
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'strength') move.fieldType = 'Psychic';
				if (move.id === 'arenitewall') move.onTry = undefined;
				if (move.id === 'strength') move.type = 'Fighting';
				if (move.id === 'calmmind') move.boosts = {spa: 2, spd: 2};
				if (move.id === 'focusblast') move.accuracy = 90;
				if (['kinesis', 'sandattack'].includes(move.id)) move.boosts = {accuracy: -2};
				if (move.id === 'meditate') move.boosts = {atk: 3};
				if (move.id === 'psychup') move.onHit = function (target, source) {
					source.cureStatus()
					let i: BoostID;
					for (i in target.boosts) {
						source.boosts[i] = target.boosts[i];
					}

					const volatilesToCopy = ['dragoncheer', 'focusenergy', 'gmaxchistrike', 'laserfocus'];
					// we need to remove all crit stage volatiles first; otherwise copying e.g. dragoncheer onto a mon with focusenergy
					// will crash the server (since addVolatile fails due to overlap, leaving the source mon with no hasDragonType to set)
					for (const volatile of volatilesToCopy) source.removeVolatile(volatile);
					for (const volatile of volatilesToCopy) {
						if (target.volatiles[volatile]) {
							source.addVolatile(volatile);
							if (volatile === 'gmaxchistrike') source.volatiles[volatile].layers = target.volatiles[volatile].layers;
							if (volatile === 'dragoncheer') source.volatiles[volatile].hasDragonType = target.volatiles[volatile].hasDragonType;
						}
					}
					this.add('-copyboost', source, target, '[from] move: Psych Up');
				};
				if (move.id === 'shoreup') { // Heals full
					move.onHit = function (pokemon) {
						const success = !!this.heal(pokemon.maxhp);
						if (!success) {
							this.add('-fail', pokemon, 'heal');
							return this.NOT_FAIL;
						}
						return success;
					}
				}
			},
			onAfterMove(source, target, move) {
				if (move.flags.wind || ['airslash', 'firespin', 'leaftornado'].includes(move.id)) {
					for (const pokemon of this.getAllActive()) {
						if (!pokemon.isSemiInvulnerable() && !pokemon.volatiles['commanding']) this.boost({accuracy: -1}, pokemon, null);
					}
				}
			},
			onDamagingHit(damage, target, source, move) {
				if (move.type === 'Water' && target.hasAbility('watercompaction')) {
					this.boost({spd: 2}, target);
				};
				if (target.hasAbility('sandspit')) {
					for (const pokemon of this.getAllActive()) {
						if (!pokemon.isSemiInvulnerable() && !pokemon.volatiles['commanding']) this.boost({accuracy: -1}, pokemon, null);
					}
				};
			},
			onTryAddVolatile(status, pokemon) {
				if (status.id === 'confusion' && (pokemon.hasType('Fighting') || pokemon.hasAbility('innerfocus'))) return null;
			},
			onModifyCritRatio(ratio, source) {
				if (source.volatiles['focusenergy']) return ratio + 1;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Beach Field');
			},
		},
		target: "all",
		type: "Ground",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	cavefield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Cave Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'cavefield',
		condition: {
			seed: {
				item: 'telluricseed',
				onUseItem(item, pokemon) {
					this.boost({def: 2});
					const typeMod = this.clampIntRange(pokemon.runEffectiveness(this.dex.getActiveMove('stealthrock')), -6, 6);
					this.damage(pokemon.maxhp * (2 ** typeMod) / 4);
				},
			},
			fieldAbilities: {
				punkrock: {
					onBasePower(basePower, attacker, defender, move) {
						if (move.flags['sound']) {
							this.debug('Punk Rock boost');
							return this.chainModify(1.5);
						}
					},
				},
				coalfurnace: {
					onResidual(pokemon) {
						pokemon.addVolatile('coalfurnace');
						this.boost({spe: 1}, pokemon);
					},
				},
				junglebeat: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.flags.sound) return this.chainModify(1.5);
					},
				},
			},
			fieldType: 'Rock',
			naturePower: 'Rock Tomb',
			secretPower: {chance: 30, volatileStatus: 'flinch'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (['hyperdrill', 'drillrun', 'drumbeating'].includes(move.id)) this.chainModify(1.5);
				if (move.type === 'Rock' && !move.flags.sound) {
					this.hint('The cavern strengthened the attack!');
					this.chainModify(1.5);
				};
				if (move.flags.sound) {
					this.hint('ECHO-Echo-echo!');
					this.chainModify(1.5);
				};
				if (move.type === 'Flying' && !move.flags.contact && !move.flags.sound) {
					this.hint('The cave choked out the air!');
					this.chainModify(0.5);
				};
				if (move.id === 'rocktomb') {
					this.hint('...Piled on!');
					this.chainModify(1.5);
				};
				if (['diamondstorm', 'powergem', 'terastarstorm', 'aciddownpour', 'sludgewave', 'subzeroslammer', 'devastatingdrake', 'dracometeor'].includes(move.id)
					|| (move.id === 'blizzard' && this.field.battlefieldState.transformation === 1)
					|| (move.id === 'dragonpulse' && this.field.battlefieldState.dragonden === 1)
					|| (['eruption', 'feverpitch', 'fusionflare', 'heatwave', 'lavaplume', 'magmadrift', 'overheat'].includes(move.id) && this.field.battlefieldState.volcanic === 1)) 
					{
					this.chainModify(1.3);
				}
			},
			onModifyMove(move) {
				if (move.type === 'Ground') move.ignoreImmunity = true;
			},
			onChargeMove(pokemon, target, move) {
				if (['bounce', 'fly'].includes(move.id)) {
					this.attrLastMove('[still]');
					this.addMove('-anim', pokemon, move.name, target);
					return false; // skip charge turn
				}
			},
			onTryMove(source, target, move) {
				if (move.id === 'skydrop') {
					this.add('-fail', source,);
					this.attrLastMove('[still]');
					this.hint(`The cave's low ceiling makes flying high impossible!`)
					return null;
				}
			},
			onAfterMove(source, target, move) {
				if (['bulldoze', 'continentalcrush', 'earthquake', 'fissure', 'magnitude', 'tectonicrage'].includes(move.id)) {
					this.hint('Bits of rock fell from the crumbling ceiling!');
					this.field.battlefieldState.collapse += 1;
				};
				if (['aciddownpour', 'sludgewave'].includes(move.id)) {
					this.hint('The cave was corrupted!');
					this.field.setBattlefield('corruptedcavefield');
				};
				if (['diamondstorm', 'powergem', 'terastarstorm'].includes(move.id)) {
					this.hint('The cave was littered with crystals!');
					this.field.setBattlefield('crystalcavernfield');
				};
				if (move.id === 'gravity') {
					this.hint('Intense gravity is pulling from deep below...'); 
					if (this.field.battlefieldState.gravity >= 1) {
						this.hint('The battle was pulled deeper into the Earth!');
						this.field.setBattlefield('deepearthfield');
					} else {
						this.field.battlefieldState.gravity += 1;
					}
				};
				if (move.id === 'dragonpulse') {
					this.hint('Draconic energy seeps in...')
					if (this.field.battlefieldState.dragonden >= 1) {
						this.hint('The draconic energy mutated the field!');
						this.field.setBattlefield('dragonsdenfield');
					} else {
						this.field.battlefieldState.dragonden += 1;
					}
				};
				if (['devastatingdrake', 'dracometeor'].includes(move.id)) {
					this.hint('The draconic energy mutated the field!');
					this.field.setBattlefield('dragonsdenfield');
				};
				if (move.id === 'blizzard') this.field.battlefieldState.transformation += 1;
				if (move.id === 'subzeroslammer' || this.field.battlefieldState.transformation >= 2) {
					this.hint('The cavern froze over!');
					this.field.setBattlefield('icyfield');
				};
				if (['eruption', 'feverpitch', 'fusionflare', 'heatwave', 'lavaplume', 'magmadrift', 'overheat'].includes(move.id)) {
					this.hint('The cave is heating up...'); 
					if (this.field.battlefieldState.volcanic >= 1) {
						this.hint('The flame ignited the cave!');
						this.field.setBattlefield('volcanicfield');
					} else {
						this.field.battlefieldState.volcanic += 1;
					}
				};
			},
			onDamage(damage, target, source, effect) {
				if (effect && effect.id === 'stealthrock') {
					return Math.floor(target.maxhp * (2 ** this.dex.getEffectiveness('Rock', target)) / 4);
				}
			},
			onFieldStart() {
				this.field.battlefieldState.transformation = 0;
				this.field.battlefieldState.gravity = 0;
				this.field.battlefieldState.dragonden = 0;
				this.field.battlefieldState.volcanic = 0;
				this.field.battlefieldState.collapse = 0;
			},
			onUpdate(pokemon) {
				if (this.field.battlefieldState.collapse === 2) {
					this.hint('The quake collapsed the ceiling!')
					for (const poke of this.getAllActive()) {
						if (poke.hasAbility(['eartheater', 'rockhead', 'bulletproof']) || poke.isProtected() || poke.side.sideConditions['wideguard']) continue;
						let damage = poke.hp;
						if (poke.hasAbility(['prismarmor', 'solidrock'])) damage = poke.baseMaxhp / 3;
						if (poke.hasAbility(['battlearmor', 'shellarmor'])) damage = poke.baseMaxhp / 2;
						if (damage >= poke.hp && (poke.volatiles['endure'] || (poke.hp === poke.maxhp && poke.hasAbility(['stalwart', 'sturdy'])))) {
							this.add('-activate', poke, poke.volatiles['endure'] ? 'move: Endure' : 'ability: ' + poke.getAbility().name);
							damage = poke.hp - 1;
						}
						this.directDamage(damage, poke);
					}
					this.field.battlefieldState.collapse = 0;
				}
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Cave Field');
			},
		},
		target: "all",
		type: "Rock",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	mountainfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Mountain Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'mountainfield',
		condition: {
			seed: {
				item: 'telluricseed',
				onUseItem(item, pokemon) {
					this.boost({atk: 2, accuracy: -1});
				},
			},
			fieldConditions: {
				tailwind: {
					durationCallback(target, source, effect) {
						this.field.setWeather('deltastream');
						return 6;
					},
					onSideEnd(side) {
						if (this.field.isWeather('deltastream')) this.field.clearWeather();
						this.add('-sideend', side, 'move: Tailwind');
					},
				},
				sunnyday: {
					durationCallback(source, effect) {
						return 8;
					},
				},
			},
			fieldAbilities: {
				rockypayload: {
					onModifyAtk(stat, attacker, defender, move) {
						if (move.type === 'Rock') return this.chainModify(2);
					},
					onModifySpA(stat, attacker, defender, move) {
						if (move.type === 'Rock') return this.chainModify(2);
					},
				},
				aerilate: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.typeChangerBoosted === this.effect) return this.chainModify(1.5);
					},
				},
				galewings: {
					onModifyPriority(priority, pokemon, target, move) {
						if (move.type === 'Flying' && (pokemon.hp === pokemon.maxhp || this.field.isWeather('deltastream'))) return priority + 1;
					},
				},
			},
			fieldType: 'Rock',
			naturePower: 'Rock Slide',
			secretPower: {chance: 30, volatileStatus: 'flinch'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (move.type === 'Rock') {
					this.hint('The mountain strengthened the attack!');
					this.chainModify(1.5);
				};
				if (move.type === 'Flying') {
					this.hint('The open air strengthened the attack!');
					this.chainModify(1.5);
				};
				if (this.field.isWeather('deltastream') && (move.flags.wind || (move.type === 'Flying' && move.category === 'Special'))) {
					this.chainModify(1.5);
				};
				if (source.hasAbility('longreach')) {
					this.chainModify(1.5);
				};
				if (['avalanche', 'thunder', 'eruption'].includes(move.id)) {
					this.hint('The mountain strengthened the attack!');
					this.chainModify(1.5);
				};
				if (['circlethrow', 'stormthrow', 'vitalthrow'].includes(move.id)) {
					this.hint(`${target.name} was thrown down partway the mountain!`);
					this.chainModify(1.5);
				};
				if (['fairywind', 'gust', 'icywind', 'mountaingale', 'ominouswind', 'razorwind', 'silverwind', 'twister'].includes(move.id)) {
					this.hint('The wind strengthened the attack!');
					this.chainModify(1.5);
				};
				if (move.id === 'hypervoice') {
					this.hint('Yodelayheehoo~');
					this.chainModify(1.5);
				};
				if (['bounce', 'fly', 'blizzard', 'glaciate', 'mountaingale', 'subzeroslammer', 'eruption', 'infernooverdrive', 'lavaplume', 'magmadrift'].includes(move.id)) {
					this.chainModify(1.3);
				}
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'thunder') move.accuracy = true;
			},
			onAfterMove(source, target, move) {
				if  (source.moveThisTurnResult && ['bounce', 'fly'].includes(move.id)) {
					this.hint('The battle was taken to the skies!');
					this.field.setBattlefield('skyfield')
				};
				if  (['blizzard', 'glaciate', 'mountaingale', 'subzeroslammer'].includes(move.id)) {
					this.hint('The mountain was covered in snow!');
					this.field.setBattlefield('snowymountainfield')
				};
				if  (['eruption', 'infernooverdrive', 'lavaplume', 'magmadrift'].includes(move.id)) {
					this.hint('The mountain erupted!');
					this.field.setBattlefield('volcanictopfield')
				};
			},
			onFieldResidual() {
				if (['hail', 'snowscape', 'sleet'].includes(this.field.weather)) {
					this.field.battlefieldState.snow += 1;
					if (this.field.battlefieldState.snow >= 3) {
						this.hint('The mountain was covered in snow!');
						this.field.setBattlefield('snowymountainfield', this.effectState.source);
					}
				}
			},
			onFieldStart() {
				this.field.battlefieldState.snow = 0;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Mountain Field');
			},
		},
		target: "all",
		type: "Rock",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	snowymountainfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Snowy Mountain Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'snowymountainfield',
		condition: {
			seed: {
				item: 'telluricseed',
				onUseItem(item, pokemon) {
					this.boost({spa: 2, accuracy: -1});
				},
			},
			fieldItems: {
				empoleoncrest: {
					onModifySpe(spe, pokemon) {
						if (pokemon.species.id !== 'empoleon') return;
						return this.chainModify(2)
					},
				},
			},
			fieldConditions: {
				tailwind: {
					durationCallback(target, source, effect) {
						this.field.setWeather('deltastream');
						return 6;
					},
					onSideEnd(side) {
						if (this.field.isWeather('deltastream')) this.field.clearWeather();
						this.add('-sideend', side, 'move: Tailwind');
					},
				},
				hail: {
					durationCallback(source, effect) {
						return 8;
					},
				},
				snowscape: {
					durationCallback() {
						return 8;
					},
				},
				sunnyday: {
					durationCallback(source, effect) {
						return 8;
					},
				},
			},
			fieldAbilities: {
				rockypayload: {
					onModifyAtk(stat, attacker, defender, move) {
						if (move.type === 'Rock') return this.chainModify(2);
					},
					onModifySpA(stat, attacker, defender, move) {
						if (move.type === 'Rock') return this.chainModify(2);
					},
				},
				icebody: {
					onResidual(target) {
						this.heal(target.baseMaxhp / 16);
					},
				},
				slushrush: {
					onModifySpe(spe, pokemon) {
						return this.chainModify(2);
					},
				},
				snowcloak: {
					onModifyAccuracy(accuracy, target) {
						if (typeof accuracy !== 'number') return;
						this.debug('Snow Cloak - decreasing accuracy');
						return this.chainModify([3277, 4096]);
					},
				},
				refrigerate: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.typeChangerBoosted === this.effect) return this.chainModify(1.5);
					},
				},
				aerilate: {
					onBasePower(basePower, pokemon, target, move) {
						if (move.typeChangerBoosted === this.effect) return this.chainModify(1.5);
					},
				},
				galewings: {
					onModifyPriority(priority, pokemon, target, move) {
						if (move.type === 'Flying' && (pokemon.hp === pokemon.maxhp || this.field.isWeather('deltastream'))) return priority + 1;
					},
				},
			},
			fieldType: 'Ice',
			naturePower: 'Avalanche',
			secretPower: {chance: 30, status: 'frz'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onBasePower(basePower, source, target, move) {
				if (['Rock', 'Ice'].includes(move.type)) {
					this.hint('The snowy mountain strengthened the attack!');
					this.chainModify(1.5);
				};
				if (move.type === 'Flying') {
					this.hint('The open air strengthened the attack!');
					this.chainModify(1.5);
				};
				if (this.field.isWeather('deltastream') && (move.flags.wind || (move.type === 'Flying' && move.category === 'Special'))) {
					this.chainModify(1.5);
				};
				if (move.type === 'Fire') {
					this.hint('The cold softened the attack!');
					this.chainModify(0.5);
				};
				if (source.hasAbility('longreach')) {
					this.chainModify(1.5);
				};
				if (move.id === 'icywind') {
					this.hint('The frigid wind strengthened the attack!');
					this.chainModify(2);
				};
				if (['avalanche', 'bittermalice', 'chillingwater', 'glaciate', 'powdersnow'].includes(move.id)) {
					this.hint('The snow strengthened the attack!');
					this.chainModify(1.5);
				};
				if (['circlethrow', 'stormthrow', 'vitalthrow'].includes(move.id)) {
					this.hint(`${target.name} was thrown down partway the mountain!`);
					this.chainModify(1.5);
				};
				if (['fairywind', 'gust', 'mountaingale', 'ominouswind', 'razorwind', 'silverwind', 'twister'].includes(move.id)) {
					this.hint('The wind strengthened the attack!');
					this.chainModify(1.5);
				};
				if (move.id === 'hypervoice') {
					this.hint('Yodelayheehoo~');
					this.chainModify(1.5);
				};
				if (['hydrosteam', 'scald', 'steameruption'].includes(move.id)) {
					this.hint('The cold softened the attack...');
					this.chainModify(0.5);
				};
				if (['burningjealousy', 'firepledge', 'flameburst', 'heatwave', 'incinerate', 'infernooverdrive', 'lavaplume', 'mindblown', 'ragingfury', 'searingshot', 'bounce', 'fly', 'eruption', 'magmadrift'].includes(move.id)) {
					this.chainModify(1.3);
				};
			},
			onEffectiveness(typeMod, target, type, move) {
				if (type === 'Ice' && typeMod > 0 && target?.hasAbility('icescales') && !this.suppressingAbility(target)) typeMod = 0;
				return move.fieldType ? typeMod + this.dex.getEffectiveness(move.fieldType, type) : typeMod;
			},
			onModifyDef(def, pokemon) {
				if (this.field.isWeather('hail') && pokemon.hasType('Ice')) return this.chainModify(1.5);
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'matchagotcha') move.drain = [13, 20];
				if (move.type === 'Rock') move.fieldType = 'Ice';
				if (move.id === 'auroraveil') move.onTry = undefined;
				if (move.id === 'bittermalice') {
					delete move.secondaries;
					move.secondaries = [
									{
							chance: 10,
							status: 'frz',
						}, {
							chance: 100,
							boosts: {atk: -1},
						},
					]
				};
				if (move.id === 'thunder') move.accuracy = true;
			},
			onAfterMove(source, target, move) {
				if (['burningjealousy', 'firepledge', 'flameburst', 'heatwave', 'incinerate', 'infernooverdrive', 'lavaplume', 'mindblown', 'ragingfury', 'searingshot'].includes(move.id)) {
					this.hint('The snow melted away!');
					this.field.setBattlefield('mountainfield');
				};
				if (source.moveThisTurnResult && ['bounce', 'fly'].includes(move.id)) {
					this.hint('The battle was taken to the skies!');
					this.field.setBattlefield('skyfield');
				};
				if (['eruption', 'magmadrift'].includes(move.id)) {
					this.hint('The mountain erupted!');
					this.field.setBattlefield('volcanictopfield');
				}
			},
			onFieldResidual() {
				if (['sunnyday', 'desolateland'].includes(this.field.weather)) {
					this.field.battlefieldState.sun += 1;
					if (this.field.battlefieldState.sun >= 3) {
						this.hint('The snow melted away!');
						this.field.setBattlefield('mountainfield', this.effectState.source);
					}
				};
			},
			onFieldStart() {
				this.field.battlefieldState.sun = 0;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.add('-fieldend', 'move: Snowy Mountain Field');
			},
		},
		target: "all",
		type: "Ice",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},
	deepearthfield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Deep Earth Field",
		pp: 10,
		priority: 0,
		flags: {nonsky: 1},
		battlefield: 'deepearthfield',
		condition: {
			seed: {
				item: 'telluricseed',
				onUseItem(item, pokemon) {
					this.boost({def: 1});
					pokemon.weighthg *= 2;
				},
			},
			fieldItems: {
				ironball: {
					onBattlefieldChange(pokemon) {
						this.boost({spe: -2}, pokemon);
					},
					onEffectiveness(typeMod, target, type, move) {
						return;
					},
					onModifySpe(spe) {
						return;
					},
				},
				magnet: {
					onBattlefieldChange(pokemon) {
						this.boost({spa: 1, spe: -1}, pokemon);
					},
				},
			},
			fieldAbilities: {
				slowstart: {
					onModifyAtk: null,
					onModifySpe: null,
				},
				powerspot: {
					onAllyBasePower(basePower, attacker, defender, move) {
						if (attacker !== this.effectState.target) {
							this.debug('Power Spot boost');
							return this.chainModify(1.5);
						}
					},
				},
				powerconstruct: {
					onResidual(pokemon) {
						if (pokemon.baseSpecies.baseSpecies !== 'Zygarde' || pokemon.transformed || !pokemon.hp) return;
						if (pokemon.species.id === 'zygardecomplete' || pokemon.hp > pokemon.maxhp / 2) return;
						this.add('-activate', pokemon, 'ability: Power Construct');
						pokemon.formeChange('Zygarde-Complete', this.effect, true);
						this.hint(`The core's energy empowered ${pokemon.name}!`)
						this.boost({atk: 1, def: 1, spa: 1, spd: 1, spe: 1});
						pokemon.formeRegression = true;
					},
				},
			},
			restoreOnResume: true,
			floatingAbilities: ['contrary', 'magnetpull', 'oblivious', 'unaware'],
			fieldType: 'Ground',
			naturePower: 'Gravity',
			secretPower: {chance: 30, volatileStatus: 'flinch'},
			effectType: "Battlefield",
			duration: 5,
			durationCallback(source, effect) {
				if (source?.hasItem('amplifieldrock')) {
					return 8;
				}
				return 5;
			},
			onEffectiveness(typeMod, target, type, move) {
				if (move.type === 'Ground' && type === 'Ground') return -1;
			},
			onBasePower(basePower, source, target, move) {
				if (move.type === 'Ground' && !target.hasType('Ground')) {
					this.hint('The earth empowered the attack!');
					this.chainModify(1.5);
				};
				if (move.type === 'Rock') {
					this.hint('The earth empowered the attack!');
					this.chainModify(1.3);
				};
				if (move.type === 'Psychic') {
					this.hint("The core's magical forces are immense!");
					this.chainModify(1.3);
				};
				if (move.priority < 0) {
					this.hint('Slow and heavy!');
					this.chainModify(1.3);
				};
				if (move.priority > 0) {
					this.hint('The intense pull slowed the attack...');
					this.chainModify(0.7);
				};
				if (move.id === 'coreenforcer') {
					this.hint('The power of the core obliterates all!');
					this.chainModify(2);
				};
				if (move.id === 'crushgrip') {
					this.hint('CRUSHED!');
					this.chainModify(2);
				};
				if (['landswrath', 'precipiceblades', 'tectonicrage'].includes(move.id)) {
					this.hint('The power of the earth is utterly overwhelming!');
					this.chainModify(2);
				};
				if (move.id === 'magnetbomb') {
					this.hint('The magnetic field is strengthened!');
					this.chainModify(2);
				};
				if (move.id === 'smackdown') {
					this.hint('Slammed into the ground!');
					this.chainModify(2);
				};
				if (move.id === 'ancientpower') {
					this.hint('The power of ages gone by...!');
					this.chainModify(1.5);
				};
				if (['bodypress', 'bodyslam', 'dragonrush', 'fling', 'gravapple', 'heatcrash', 'heavyslam', 'iciclecrash', 'steamroller', 'stomp', 'submission'].includes(move.id)) {
					this.hint('The attack came crashing down!');
					this.chainModify(1.5);
				};
				if (['circlethrow', 'stormthrow', 'vitalthrow'].includes(move.id)) {
					this.hint('Slammed into the ground!');
					this.chainModify(1.5);
				};
				if (['crabhammer', 'hammerarm', 'icehammer'].includes(move.id)) {
					this.hint(`${source.name} threw their whole weight into it!`);
					this.chainModify(1.5);
				};
				if (['lowkick', 'grassknot'].includes(move.id)) {
					this.hint('Enjoy the trip!');
					this.chainModify(1.5);
				};
				if (move.id === 'spacialrend') {
					this.hint('The intense gravity is ruptured!');
					this.chainModify(1.5);
				};
				if (['thousandarrows', 'thousandwaves'].includes(move.id)) {
					this.hint('The power of the earth is utterly overwhelming!');
					this.chainModify(1.5);
				};
			},
			onModifyPriority(priority, pokemon, target, move) {
				if (move.id === 'coreenforcer') return priority - 1;
			},
			onModifyMove(move, pokemon, target) {
				if (move.id === 'magneticflux') move.onHitSide = function (side, source, move) {
					const targets = side.allies().filter(ally => (ally.hasAbility(['plus', 'minus']) &&
						(!ally.volatiles['maxguard'] || this.runEvent('TryHit', ally, source, move))));
					if (!targets.length) return false;

					let didSomething = false;
					for (const target of targets) {
						let boostValue = 2
						didSomething = this.boost({def: boostValue, spd: boostValue}, target, source, move, false, true) || didSomething;
					}
					return didSomething;
				};
				if (move.id === 'autotomize') move.boosts = {spe: 3};
				if (move.id === 'eerieimpulse') move.boosts = {spa: -3};
				if (['crushgrip', 'wringout', 'hardpress'].includes(move.id)) {
					move.basePower = move.id === 'hardpress' ? 100 : 120;
					move.basePowerCallback = undefined;
				};
				if (move.id === 'gyroball') {
					move.basePower = 150;
					move.basePowerCallback = undefined;
				};
				if (move.id === 'gravity') {
					move.condition = undefined;
					move.target = 'allAdjacentFoes';
					move.damageCallback = function (pokemon, target) {
						return this.clampIntRange(Math.floor(target.getUndynamaxedHP() / 2), 1);
					}
				};
				if (['heatcrash', 'heavyslam'].includes(move.id)) {
					move.basePowerCallback = function (pokemon, target) {
						const ratio = Math.floor(pokemon.getWeight() / target.getWeight()) * 2;
						if (ratio >= 5) return 120;
						if (ratio >= 4) return 100;
						if (ratio >= 2) return 60;
						return 40;
					};
				};
				if (['lowkick', 'grassknot', 'topsyturvy'].includes(move.id)) {
					if (move.id === 'topsyturvy') {
						move.type = 'Ground';
						move.category = 'Physical';
						move.target = 'allAdjacent';
					}
					move.basePowerCallback = function (pokemon, target) {
						const targetWeight = target.getWeight() * 2;
						let bp;
						if (targetWeight >= 2000) {
							bp = 120;
						} else if (targetWeight >= 1000) {
							bp = 100;
						} else if (targetWeight >= 500) {
							bp = 80;
						} else if (targetWeight >= 250) {
							bp = 60;
						} else if (targetWeight >= 100) {
							bp = 40;
						} else {
							bp = 20;
						}
						this.debug(`BP: ${bp}`);
						return bp;
					}
				};
				if (move.id === 'magnetrise') {
					move.volatileStatus = undefined;
					move.condition = undefined;
					move.onTry = undefined;
					move.boosts = {spe: 2};
				};
				if (move.id === 'psywave') {
					move.damageCallback = function (pokemom) {
						return (this.random(100, 151) * pokemon.level) / 100;
					}
				};
				if (move.id === 'rototiller') {
					move.onHitField = function (target, source) {
						const targets: Pokemon[] = [];
						let anyAirborne = false;
						for (const pokemon of this.getAllActive()) {
							if (!pokemon.runImmunity('Ground')) {
								this.add('-immune', pokemon);
								anyAirborne = true;
								continue;
							}
							if (pokemon.hasType('Grass')) {
								// This move affects every grounded Grass-type Pokemon in play.
								targets.push(pokemon);
							}
						}
						if (!targets.length && !anyAirborne) return false; // Fails when there are no grounded Grass types or airborne Pokemon
						for (const pokemon of targets) {
							this.boost({ atk: 2, spa: 2 }, pokemon, source);
						}
					}
				};
				if (move.id === 'seismictoss') move.damage = Math.floor(pokemon.level * 1.5);
			},
			onModifySpe(spe, pokemon) {
				if (pokemon.hasItem('floatstone')) return this.chainModify(1.2);
			},
			onChargeMove(pokemon, target, move) {
				if (move.id === 'geomancy') {
					this.attrLastMove('[still]');
					this.addMove('-anim', pokemon, move.name, target);
					return false; // skip charge turn
				}
			},
			onSwitchIn(pokemon) {
				if (pokemon.hasAbility('heavymetal')) {
					this.hint(`${pokemon.name}'s weight makes it harder to be moved!`)
					this.boost({def: 1, spe: -1})
				};
				if (pokemon.hasAbility('lightmetal')) {
					this.hint(`${pokemon.name}'s Light Metal allows it to move faster!`)
					this.boost({spe: 1})
				};
				if (pokemon.hasAbility('slowstart')) {
					this.hint('The ancient giant is slow but powerful!');
					this.boost({atk: 1, def: 1, spd: 1, spe: -6, evasion: -6});
				};
				if (pokemon.hasItem('ironball')) this.boost({spe: -2});
				if (pokemon.hasItem('magnet')) {
					this.hint(`${pokemon.name}'s Magnet is affected by the magnetic field!`)
					this.boost({spa: 1, spe: -1});
				}
			},
			onPseudoWeatherChange(target, source, pseudoWeather) {
				if (!this.field.pseudoWeather['gravity']) this.field.addPseudoWeather('gravity'); //gravity should always be active
				this.field.pseudoWeather['gravity'].duration = 0; //should make it infinite
			},
			onFieldStart(field, source) {
				field.addPseudoWeather('gravity', source);
				field.pseudoWeather['gravity'].duration = 0;
			},
			onFieldResidualOrder: 27,
			onFieldResidualSubOrder: 7,
			onFieldEnd() {
				this.field.removePseudoWeather('gravity');
				this.add('-fieldend', 'move: Deep Earth Field');
			},
		},
		target: "all",
		type: "Ground",
		zMove: {boost: {spa: 1}},
		contestType: "Clever",
	},

	// Interceptium Z moves
	radiantclaw: {
		num: 0,
		name: "Radiant Claw",
		accuracy: 100,
		basePower: 120,
		category: "Physical",
		pp: 15,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		recoil: [1, 3],
		target: "normal",
		type: "Fairy",
		shortDesc: "Has 1/3 recoil.",
	},
	injection: {
		num: 0,
		name: "Injection",
		accuracy: 100,
		basePower: 75,
		category: "Special",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1, heal: 1},
		drain: [1, 2],
		target: "normal",
		type: "Steel",
		shortDesc: "The user recovers 50% of the damage dealt.",
	},
	cauterize: {
		num: 0,
		name: "Cauterize",
		accuracy: 100,
		basePower: 90,
		category: "Special",
		pp: 15,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1, allyanim: 1},
		onTryMove: BaseMoves.pollenpuff.onTryMove,
		onTryHit(target, source, move) {
			if (source.isAlly(target)) {
				move.basePower = 0;
				move.infiltrates = true;
			}
		},
		onHit: BaseMoves.pollenpuff.onHit,
		target: "normal",
		type: "Fire",
		shortDesc: "Damages a foe or restores 1/2 of an ally's maximum HP.",
	},
	vorpalblade: {
		num: 0,
		name: "Vorpal Blade",
		accuracy: 100,
		basePower: 80,
		category: "Physical",
		pp: 20,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		onModifyMove(move, pokemon, target) {
			this.dex.moves.get('secretpower').onModifyMove!.call(this, move, pokemon, target);
		},
		secondary: {chance: 30, status: 'par'},
		target: "allAdjacentFoes",
		type: "Fairy",
		shortDesc: "Hits both foes. Its secondary effect depends on the field.",
	},
	beasthunter: {
		num: 0,
		name: "Beast Hunter",
		accuracy: 100,
		basePower: 95,
		category: "Special",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1, metronome: 1},
		onModifyMove(move, pokemon, target) {
			ModMoves.photongeyser.onModifyMove!.call(this, move, pokemon, target);
		},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[anim] Beast Hunter ' + move.category);
		},
		onAfterMoveSecondarySelf(source, target, move) {
			this.hint(move.category + " Beast Hunter");
		},
		target: "allAdjacentFoes",
		type: "Dragon",
		shortDesc: "Uses the higher attacking stat. Deals 1/4 damage through protection.",
	},
	ravage: {
		num: 0,
		name: "Ravage",
		accuracy: 100,
		basePower: 75,
		category: "Physical",
		pp: 20,
		priority: 0,
		flags: {protect: 1, mirror: 1, metronome: 1},
		basePowerCallback(pokemon, target, move) {
			return target.status || target.hasAbility('comatose') ? move.basePower * 2 : move.basePower;
		},
		target: "normal",
		type: "Dark",
		shortDesc: "Power doubles if the target has a status condition.",
	},
	unleashedpower: {
		num: 0,
		accuracy: true,
		basePower: 150,
		category: "Special",
		name: "Unleashed Power",
		shortDesc: "Uses the user's Hidden Power type. Breaks screens.",
		pp: 1,
		priority: 0,
		flags: {},
		isZ: true,
		onModifyType(move, pokemon) {
			move.type = pokemon.hpType || 'Normal';
		},
		onModifyMove(move, pokemon, target) {
			ModMoves.photongeyser.onModifyMove!.call(this, move, pokemon, target);
		},
		onTryHit(pokemon) {
			// will shatter screens through sub, before you hit
			pokemon.side.removeSideCondition('reflect');
			pokemon.side.removeSideCondition('lightscreen');
			pokemon.side.removeSideCondition('antimattershield');
			pokemon.side.removeSideCondition('arenitewall');
		},
		target: "normal",
		type: "Normal",
		contestType: "Cool",
	},
	blindingspeed: {
		num: 0,
		accuracy: true,
		basePower: 80,
		category: "Physical",
		name: "Blinding Speed",
		shortDesc: "Uses the user's primary type. Its ally moves next.",
		pp: 1,
		priority: 2,
		flags: {protect: 1},
		isZ: true,
		onModifyType(move, pokemon) {
			const types = pokemon.getTypes();
			let type = types[0];
			if (type === 'Bird') type = '???';
			if (type === '???' && types[1]) type = types[1];
			move.type = type;
		},
		onModifyMove(move, pokemon, target) {
			ModMoves.photongeyser.onModifyMove!.call(this, move, pokemon, target);
		},
		onAfterMove(source, target, move) {
			if (this.gameType !== 'doubles' || !source.moveThisTurnResult) return;
			const ally = source.allies()[0];
			if (!ally) return;
			const action = this.queue.willMove(ally);
			if (action) {
				this.queue.prioritizeAction(action);
				this.add('-activate', ally, 'move: After You');
			}
		},
		target: "normal",
		type: "Normal",
		contestType: "Cool",
	},
	domainshift: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Domain Shift",
		shortDesc: "Sets a random field or terrain for 5 turns.",
		pp: 1,
		priority: 0,
		flags: {},
		isZ: true,
		onHit(target, source, move) {
			const fields = ['swampfield', 'desertfield', 'icyfield', 'rockyfield', 'cavefield', 'mountainfield', 'deepearthfield', 'hauntedfield', 'cityfield', 'psychicterrain', 'grassyterrain', 'mistyterrain', 'electricterrain'];
			if (source.item === 'interceptiumzparagon') fields.push('rainbowfield', 'forestfield', 'factoryfield', 'watersurfacefield', 'crystalcavernfield', 'snowymountainfield', 'blessedfield', 'fairytalefield', 'starlightarenafield', 'bewitchedwoodsfield', 'skyfield');
			if (source.item === 'interceptiumzrenegade') fields.push('darkcrystalcavernfield', 'volcanicfield', 'corrosivefield', 'corrosivemistfield', 'volcanictopfield', 'shortcircuitfield', 'murkwatersurfacefield', 'dragonsdenfield', 'dimensionalfield', 'frozendimensionalfield', 'infernalfield', 'backalleyfield');
			const choices = fields.filter(id => id !== this.field.battlefield && id !== this.field.terrain && this.dex.conditions.get(id).exists);
			while (choices.length) {
				const [id] = choices.splice(this.random(choices.length), 1);
				if (this.dex.conditions.get(id).effectType === 'Terrain') {
					if (!this.field.setTerrain(id, source, move)) continue;
					this.field.terrainState.duration = 5;
				} else {
					if (!this.field.setBattlefield(id, source, move)) continue;
					this.field.battlefieldState.duration = 5;
				}
				return;
			}
			return false;
		},
		target: "self",
		type: "???",
		contestType: "Cool",
	},
	elysianshield: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Elysian Shield",
		shortDesc: "Raises both defenses by 1. Sets Aurora Veil for 5 turns.",
		pp: 1,
		priority: 0,
		flags: {},
		isZ: "interceptiumzparagon",
		onTry(source) {
			if (source.item !== 'interceptiumzparagon') return false;
		},
		onHit(source) {
			if (source.side.addSideCondition('auroraveil', source, this.effect)) source.side.sideConditions['auroraveil'].duration = 5;
		},
		boosts: {
			def: 1,
			spd: 1,
		},
		target: "self",
		type: "Fairy",
		contestType: "Cool",
	},
	chthonicmalady: {
		num: 0,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Chthonic Malady",
		shortDesc: "Lowers both offenses by 2. Petrifies and torments the target.",
		pp: 1,
		priority: 0,
		flags: {},
		isZ: "interceptiumzrenegade",
		onTry(source) {
			if (source.item !== 'interceptiumzrenegade') return false;
		},
		onHit(target, source, move) {
			if (target.addVolatile('torment', source, move)) target.volatiles['torment'].duration = 3;
			target.trySetStatus('ptr', source, move);
		},
		boosts: {
			atk: -2,
			spa: -2,
		},
		target: "normal",
		type: "Shadow",
		contestType: "Cool",
	},
};
export const Moves: import('../../../sim/dex-moves').ModdedMoveDataTable = Dex.deepClone(ModMoves);
