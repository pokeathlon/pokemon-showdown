const {Dex} = require('../../../sim/dex');
export const ModConditions: import('../../../sim/dex-conditions').ModdedConditionDataTable = {
	arceus: {
		inherit: true,
		onType(types, pokemon) {
			if (pokemon.transformed || pokemon.ability !== 'multitype') return types;
			if (this.field.isBattlefield('newworldfield') && pokemon.speciesState.worldType) return [pokemon.speciesState.worldType];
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
	silvally: {
		inherit: true,
		onType(types, pokemon) {
			if (pokemon.transformed || pokemon.ability !== 'rkssystem' && this.gen >= 8) return types;
			if (this.field.isBattlefield('newworldfield') && pokemon.speciesState.worldType) return [pokemon.speciesState.worldType];
			let type: string | undefined = 'Normal';
			if (pokemon.ability === 'rkssystem') {
				type = pokemon.getItem().onMemory;
				if (!type) {
					type = 'Normal';
				}
				if (this.field.isBattlefield('blessedfield')) {
					type = 'Dark';
					this.hint('A false god holds no power here...')
				}
				if (this.field.isBattlefield('glitchfield')) {
					type = '???';
					this.hint(`${pokemon.name} was corrupted by the rogue data!`)
				}
			}
			return [type];
		},
	},
	partiallytrapped: {
		inherit: true,
		onStart(pokemon, source) {
			this.add('-activate', pokemon, 'move: ' + this.effectState.sourceEffect, '[of] ' + source);
			this.effectState.boundDivisor = source.hasItem('bindingband') ? 6 : 8;
			if (this.effectState.sourceEffect.id === 'thundercage' && this.field.isTerrain('electricterrain')) this.effectState.boundDivisor = 6;
			if (this.effectState.sourceEffect.id === 'snaptrap' && this.field.isTerrain('grassyterrain')) this.effectState.boundDivisor = 6;
			if (this.effectState.sourceEffect.id === 'whirlpool' && this.field.isBattlefield(['watersurfacefield','underwaterfield'])) this.effectState.boundDivisor = 6;
			if (this.effectState.sourceEffect.id === 'thundercage' && !this.field.battlefield && this.field.isTerrain('electricterrain')) this.effectState.boundDivisor = 6;
			if (this.effectState.sourceEffect.id === 'magmastorm' && this.field.isBattlefield('dragonsdenfield')) this.effectState.boundDivisor = 6;
			if (this.effectState.sourceEffect.id === 'firespin' && this.field.isBattlefield(['volcanicfield', 'hauntedfield'])) this.effectState.boundDivisor = 6;
			if (this.effectState.sourceEffect.id === 'infestation' && this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 3) this.effectState.boundDivisor = 6;
			if (this.effectState.sourceEffect.id === 'infestation' && this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 4) this.effectState.boundDivisor = 4;
			if (this.effectState.sourceEffect.id === 'infestation' && this.field.isBattlefield('flowergardenfield') && this.field.battlefieldState.growth === 5) this.effectState.boundDivisor = 3;
			if (this.effectState.sourceEffect.id === 'sandtomb' && this.field.isBattlefield('desertfield')) this.effectState.boundDivisor = 6;
			if (this.effectState.sourceEffect.id === 'infestation' && this.field.isBattlefield('forestfield')) this.effectState.boundDivisor = 6;
		},
		onResidual(pokemon) {
			const source = this.effectState.source;
			// G-Max Centiferno and G-Max Sandblast continue even after the user leaves the field
			const gmaxEffect = ['gmaxcentiferno', 'gmaxsandblast'].includes(this.effectState.sourceEffect.id);
			if (source && (!source.isActive || source.hp <= 0 || !source.activeTurns) && !gmaxEffect) {
				delete pokemon.volatiles['partiallytrapped'];
				this.add('-end', pokemon, this.effectState.sourceEffect, '[partiallytrapped]', '[silent]');
				return;
			}
			this.damage(pokemon.baseMaxhp / this.effectState.boundDivisor);
			if (this.field.isBattlefield('beachfield') && this.effectState.sourceEffect.id === 'sandtomb') this.boost({accuracy: -1}); 
		},
	},
	hail: {
		inherit: true,
		durationCallback(source, effect) {
			if (source?.hasItem('icyrock') || this.field.isBattlefield(['icyfield','frozendimensionalfield','skyfield', 'snowymountainfield'])) {
				return 8;
			}
			return 5;
		},
		onWeather(target) {
			let damageMod = this.field.isBattlefield('frozendimensionalfield') ? 2: 1
			this.damage(target.baseMaxhp * damageMod / 16);
		},
	},
	snowscape: {
		inherit: true,
		durationCallback(source, target, effect) {
			if (source?.hasItem('icyrock') || (effect?.id === 'chillyreception' && this.field.isBattlefield('bigtoparenafield')) || this.field.isBattlefield(['skyfield', 'icyfield'])) {
				return 8;
			}
			return 5;
		},
	},
	rainbowterrain: {
		name: "Rainbow Terrain",
		effectType: 'Terrain',
		onFieldStart() {
			this.add('-fieldstart', 'Rainbow Terrain');
		},
		onBasePower(basePower, source, target, move) {
			if (move.category === 'Special' && move.type === 'Normal') this.chainModify(1.3);
			if (['aurorabeam', 'dazzlinggleam', 'dragonpulse', 'firepledge', 'fleurcannon', 'grasspledge', 'heartstamp',
				'hiddenpower', 'judgment', 'luminacrash', 'mirrorbeam', 'mistball', 'moonblast', 'mysticalfire', 'oceanicoperetta',
				'prismaticlaser', 'relicsong', 'sacredfire', 'secretpower', 'silverwind', 'solarbeam', 'solarblade', 'sparklingaria',
				'triattack', 'twinkletackle', 'waterpledge', 'weatherball', 'zenheadbutt'].includes(move.id)) this.chainModify(1.5);
		},
		onModifyMove(move, pokemon) {
			if (move.category === 'Special' && move.type === 'Normal') {
				const subtype = this.sample(this.dex.types.all()).name;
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
		durationCallback(source, effect) {
			if (source?.hasItem('damprock') || this.field.isBattlefield('skyfield')) {
				return 8;
			}
			return 5;
		},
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
		durationCallback(source, effect) {
			if (source?.hasItem('heatrock') || this.field.isBattlefield(['skyfield','desertfield', 'mountainfield', 'snowymountainfield'])) {
				return 8;
			}
			return 5;
		},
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
		durationCallback(source, effect) {
			if (source?.hasItem('smoothrock') || this.field.isBattlefield(['skyfield','desertfield', 'beachfield'])) {
				return 8;
			}
			return 5;
		},
		onWeather(target) {
			let modifier = this.field.isBattlefield('desertfield')? 8 : 16;
			this.damage(target.baseMaxhp / modifier);
		},
	},
	brn: {
		inherit: true,
		onResidual(pokemon) {
			let modifier = this.field.isBattlefield('icyfield')? 32 : 16;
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
			let mod = this.field.isBattlefield(['dimensionalfield'])? 2 : 1;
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
