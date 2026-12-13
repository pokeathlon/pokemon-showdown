const {Dex} = require('../../../sim/dex');
export const ModConditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	arceus: {
		inherit: true,
		onType(types, pokemon) {
			if (pokemon.transformed || pokemon.ability !== 'multitype') return types;
			let type: string | undefined = 'Normal';
			if (pokemon.ability === 'multitype') {
				type = pokemon.getItem().onPlate;
				if (!type) {
					type = 'Normal';
				}
			}
			return [type];
		},
	},
	hail: {
		inherit: true,
		onWeather(target) {
			const damageMod = 1
			this.damage(target.baseMaxhp * damageMod / 16);
		},
	},
	rainbowterrain: {
		name: "Rainbow Terrain",
		effectType: 'Terrain',
		weatherCombination: [['sunnyday', 'desolateland'], ['raindance', 'primordialsea']],
		fieldType: 'Dragon',
		naturePower: 'Aurora Beam',
		secretPower() {
			return {chance: 30, status: this.sample(['frz', 'brn', 'psn', 'par', 'slp'])};
		},
		onFieldStart() {
			this.add('-fieldstart', 'Rainbow Terrain');
		},
		onBasePower(basePower, source, target, move) {
			if (move.category === 'Special' && move.type === 'Normal' && !this.field.isBattlefield(['blessedfield', 'deuxfinalisfield', 'rainbowfield'])) this.chainModify(1.3);
			if (['aurorabeam', 'dazzlinggleam', 'dragonpulse', 'firepledge', 'fleurcannon', 'grasspledge', 'heartstamp',
				'hiddenpower', 'judgment', 'luminacrash', 'mirrorbeam', 'mistball', 'moonblast', 'mysticalfire', 'oceanicoperetta',
				'prismaticlaser', 'relicsong', 'sacredfire', 'secretpower', 'silverwind', 'solarbeam', 'solarblade', 'sparklingaria',
				'triattack', 'twinkletackle', 'waterpledge', 'weatherball', 'zenheadbutt'].includes(move.id)) this.chainModify(1.5);
		},
		onModifyMove(move, pokemon) {
			if (move.category === 'Special' && move.type === 'Normal') {
				const subtype = this.sample(this.dex.types.names().filter(type => !['Normal', 'Shadow', 'Stellar'].includes(type)));
				move.terrainType = subtype;
				const original = move.onEffectiveness;
				move.onEffectiveness = function (typeMod, target, type, move) {
					return (original?.call(this, typeMod, target, type, move) ?? typeMod) + this.dex.getEffectiveness(subtype, type);
				};
				this.hint(subtype + '!');
			}
			for (const secondary of move.secondaries || []) {
				if (secondary.chance && !(secondary.volatileStatus === 'flinch' && pokemon.hasAbility('serenegrace'))) secondary.chance *= 2;
			}
		},
		onChargeMove(pokemon, target, move) {
			if (['solarbeam', 'solarblade'].includes(move.id)) return false;
		},
		onFieldResidualOrder: 27,
		onFieldResidualSubOrder: 7,
		onFieldResidual() {
			if (this.field.isWeather(['hail', 'snowscape', 'sandstorm'])) this.field.clearTerrain();
		},
		onFieldEnd() {
			this.add('-fieldend', 'Rainbow Terrain');
		},
	},
	raindance: {
		inherit: true,
		onFieldStart(field, source, effect) {
			if (effect?.effectType === 'Ability') {
				if (this.gen <= 5) this.effectState.duration = 0;
				this.add('-weather', 'RainDance', '[from] ability: ' + effect.name, `[of] ${source}`);
			} else {
				this.add('-weather', 'RainDance');
			}
		},
	},
	sunnyday: {
		inherit: true,
		onFieldStart(battle, source, effect) {
			if (effect?.effectType === 'Ability') {
				if (this.gen <= 5) this.effectState.duration = 0;
				this.add('-weather', 'SunnyDay', '[from] ability: ' + effect.name, `[of] ${source}`);
			} else {
				this.add('-weather', 'SunnyDay');
			}
		},
	},
	sandstorm: {
		inherit: true,
		onWeather(target) {
			let modifier = 16;
			this.damage(target.baseMaxhp / modifier);
		},
	},
	brn: {
		inherit: true,
		onResidual(pokemon) {
			let modifier = 16;
			this.damage(pokemon.baseMaxhp / modifier);
		},
	},
	shadowsky: {
		name: 'Shadow Sky',
		effectType: 'Weather',
		duration: 5,
		durationCallback(source, effect) {
			if (source?.hasItem('amplifieldrock')) {
				return 8;
			}
			return 5;
		},
		onFieldStart(field, source, effect) {
			if (effect?.effectType === 'Ability') {
				this.add('-weather', 'Shadow Sky', '[from] ability: ' + effect.name, `[of] ${source}`);
			} else {
				this.add('-weather', 'Shadow Sky');
			}
		},
		onWeatherModifyDamage(damage, attacker, defender, move) {
			if (defender.hasItem('utilityumbrella')) return;
			if (move.type === 'Shadow') {
				this.debug('Shadow Sky fire boost');
				return this.chainModify(1.5);
			}
		},
		onFieldResidualOrder: 1,
		onFieldResidual() {
			this.add('-weather', 'Shadow Sky', '[upkeep]');
			if (this.field.isWeather('shadowsky')) this.eachEvent('Weather');
		},
		onWeather(target) {
			let mod = 1;
			this.damage(target.baseMaxhp*mod / 16);
		},
		onFieldEnd() {
			this.add('-weather', 'none');
		},
	},
	ptr: {
		name: 'ptr',
		effectType: 'Status',
		onStart(target, source, sourceEffect) {
			if (sourceEffect && sourceEffect.effectType === 'Ability') {
				this.add('-status', target, 'ptr', '[from] ability: ' + sourceEffect.name, `[of] ${source}`);
			} else {
				this.add('-status', target, 'ptr');
			}
		},
		onAfterMove(pokemon, target, move) {
			if (move.isExternal) return;
			this.effectState.drainTurn = this.turn;
			const foe = pokemon.side.foe.active[pokemon.side.foe.active.length - 1 - pokemon.position];
			if (!foe?.hp) return;
			const damage = this.damage(pokemon.baseMaxhp / 8, pokemon, foe);
			if (damage) this.heal(damage, foe, pokemon, 'drain');
		},
		onMoveAborted(pokemon, target, move) {
			this.singleEvent('AfterMove', this.effect, this.effectState, pokemon, target, move);
		},
	},
};
export const Conditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = Dex.deepClone(ModConditions);
