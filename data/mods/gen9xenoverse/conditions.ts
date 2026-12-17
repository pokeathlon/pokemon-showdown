export const Conditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	// Additions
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
		onFieldResidualOrder: 8,
		onFieldResidual() {
			for (const pokemon of this.getAllActive()) {
				if (!pokemon.hasType(['Water', 'Poison'])) this.directDamage(pokemon.baseMaxhp / 10, pokemon);
			}
		},
		onFieldEnd() {
			this.add('-fieldend', 'move: Acid Rain');
		},
	},
	bidoof: {
		name: 'Bidoof-Legend',
		onBeforeSwitchIn(pokemon) {
			pokemon.setType('Normal');
		},
		onSwitchIn(pokemon) {
			if (pokemon.baseSpecies.id === 'bidooflegend') {
				const item = pokemon.getItem();
				const targetForme = (item?.onPlate ? 'Bidoof-' + item.onPlate : 'Bidoof-Legend');
				if (pokemon.species.name !== targetForme) {
					pokemon.formeChange(targetForme);
				}
			}
		},
		onTypePriority: 1,
		onType(types, pokemon) {
			if (pokemon.transformed || pokemon.ability !== 'multitype' && this.gen >= 8 || !['arceus', 'bidooflegend'].includes(pokemon.baseSpecies.id)) return types;
			let type: string | undefined = 'Normal';
			if (pokemon.ability === 'multitype' || pokemon.baseSpecies.id == 'bidooflegend') {
				type = pokemon.getItem().onPlate;
				if (!type) {
					type = 'Normal';
				}
			}
			return [type];
		},
	},
};
