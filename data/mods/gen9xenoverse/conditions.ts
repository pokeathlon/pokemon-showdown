import { Conditions as Gen6 } from '../gen6/conditions';

export const Conditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	brn: {
		inherit: true,
		onModifyDamage(damage, source, target, move) {
			if (move.id === 'facade' && move.category === 'Physical' && !source.hasAbility('guts')) {
				return this.modify(damage, 0.5);
			}
		},
		onResidual: Gen6.brn.onResidual,
	},
	par: {
		inherit: true,
		onModifySpe: Gen6.par.onModifySpe,
	},
	confusion: {
		inherit: true,
		onBeforeMovePriority: 9,
		onBeforeMove(pokemon) {
			this.effectState.time--;
			if (!this.effectState.time) {
				pokemon.removeVolatile('confusion');
				return;
			}
			this.add('-activate', pokemon, 'confusion');
			if (this.randomChance(1, 2)) return;
			const damage = this.actions.getDamage(pokemon, pokemon, 40, true);
			if (damage) this.directDamage(damage, pokemon, pokemon);
			return false;
		},
	},
	stall: {
		inherit: true,
		counterMax: 65536,
		onStart() {
			this.effectState.counter = 2;
		},
		onRestart() {
			if (this.effectState.counter < (this.effect as Condition).counterMax!) this.effectState.counter *= 2;
			this.effectState.duration = 2;
		},
	},
	gem: {
		inherit: true,
		onBasePower(basePower, user, target, move) {
			return this.chainModify(1.5);
		},
	},
	partiallytrapped: {
		inherit: true,
		durationCallback(target, source) {
			if (source?.hasItem('gripclaw')) return 5;
			return this.random(4, 6);
		},
		onResidual(pokemon) {
			const source = this.effectState.source;
			if (!source.isActive || !source.hp || !source.activeTurns) {
				pokemon.removeVolatile('partiallytrapped');
				return;
			}
			this.directDamage(pokemon.baseMaxhp / (source.hasItem('bindingband') ? 8 : 16), pokemon, source);
		},
	},
	acidrain: {
		name: 'Acid Rain',
		onFieldStart() {
			this.add('-fieldstart', 'move: Acid Rain');
		},
		onFieldResidualOrder: 11,
		onFieldResidualSubOrder: 6,
		onFieldResidual() {
			for (const pokemon of this.getAllActive()) {
				if (!pokemon.hasType(['Water', 'Poison'])) this.directDamage(pokemon.baseMaxhp / 10, pokemon);
			}
		},
		onFieldEnd() {
			this.add('-fieldend', 'move: Acid Rain');
		},
	},
};
