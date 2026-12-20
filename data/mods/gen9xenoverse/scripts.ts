import { Battle } from '../../../sim/battle';
import { BattleActions } from '../../../sim/battle-actions';
import { Species } from '../../../sim/dex-species';
import { Pokemon } from '../../../sim/pokemon';
import { cutDex } from '../gen5xenoverse/pokedex';

export const Scripts: ModdedBattleScriptsData = {
	gen: 9,
	inherit: 'gen9',
	init() {
		for (const id in this.data.Pokedex) {
			const species = this.modData('Pokedex', id);
			if (species.isCosmeticForme) continue;
			const item = this.data.Items[this.toID(species.requiredItem)];
			if (cutDex[id] || species.eggGroups?.includes('Xenoverse') || (item?.megaStone && !item.isNonstandard)) {
				species.isNonstandard = null;
				species.gen = 9;
				if (this.data.FormatsData[id]?.tier === 'Illegal' && this.data.FormatsData[id].natDexTier) {
					this.modData('FormatsData', id).tier = this.data.FormatsData[id].natDexTier;
				}
			} else {
				species.isNonstandard = 'Custom';
				species.tier = 'Illegal';
			}
			if (this.data.FormatsData[id]?.isNonstandard) this.modData('FormatsData', id).isNonstandard = species.isNonstandard;
		}
		this.species.speciesCache.set('mewtwox' as ID, new Species(this.data.Pokedex.mewtwox));
		this.data.Rulesets.obtainable = {
			...this.data.Rulesets.obtainable,
			onChangeSet(set) {
				const species = this.dex.species.get(set.species);
				const item = this.dex.items.get(set.item);
				if (species.name === 'Bidoof-Legend' && item.onPlate && item.forcedForme) set.species = item.forcedForme;
				if ((item.id === 'terrestrialring' || item.id === 'xenoversalring') && item.itemUser?.includes(species.name) &&
					set.ability !== species.abilities.H) {
					set.species = species.name + (item.id === 'terrestrialring' ? '-Terrestrial' : '-Xenoversal');
					if (set.ability === species.abilities[0]) set.ability = this.dex.species.get(set.species).abilities[0];
				}
			},
		};
		for (const id in this.data.Items) {
			const item = this.data.Items[id];
			if (!item.onPlate || item.zMove) continue;
			this.modData('Items', id).forcedForme = 'Bidoof-Legend-' + item.onPlate;
			this.modData('Items', id).onTakeItem = this.data.Items.soundplate.onTakeItem;
		}
	},
	getActionSpeed(action) {
		if (action.choice === 'move') {
			const tailwind = !!action.pokemon.side.sideConditions['tailwind'];
			const cheering = !!action.pokemon.volatiles['cheering'];
			const unburden = !!action.pokemon.volatiles['unburden'] && !action.pokemon.item;
			if (action.tailwind === tailwind && action.cheering === cheering && action.unburden === unburden) return;
			action.tailwind = tailwind;
			action.cheering = cheering;
			action.unburden = unburden;
		}
		Battle.prototype.getActionSpeed.call(this, action);
	},
	pokemon: {
		isGrounded(negateImmunity) {
			if (negateImmunity && this.hasItem('ringtarget')) return true;
			return Pokemon.prototype.isGrounded.call(this, negateImmunity);
		},
		setStatus(status, source, sourceEffect, ignoreImmunities) {
			const id = this.battle.dex.toID(status);
			if (!ignoreImmunities && this.hasItem('ringtarget') && ['psn', 'tox', 'brn', 'frz'].includes(id)) {
				if (!this.battle.runEvent('Immunity', this, null, null, id === 'tox' ? 'psn' : id)) return false;
				ignoreImmunities = true;
			}
			return Pokemon.prototype.setStatus.call(this, status, source, sourceEffect, ignoreImmunities);
		},
	},
	actions: {
		hitStepAccuracy(targets, pokemon, move) {
			if (move.ohko || move.accuracy === true) {
				return BattleActions.prototype.hitStepAccuracy.call(this, targets, pokemon, move);
			}
			const results = [];
			for (const target of targets) {
				this.battle.activeTarget = target;
				let accuracy = this.battle.runEvent('ModifyAccuracy', target, pokemon, move, move.accuracy);
				if (accuracy !== true) {
					const acc = move.ignoreAccuracy ? 0 :
						this.battle.runEvent('ModifyBoost', pokemon, null, null, {...pokemon.boosts}).accuracy;
					const eva = move.ignoreEvasion || target.volatiles['foresight'] || target.volatiles['miracleeye'] ?
						0 : this.battle.runEvent('ModifyBoost', target, null, null, {...target.boosts}).evasion;
					accuracy = acc >= 0 ? accuracy * (3 + acc) / 3 : accuracy * 3 / (3 - acc);
					accuracy = this.battle.trunc(eva >= 0 ? accuracy * 3 / (3 + eva) : accuracy * (3 - eva) / 3);
				}
				accuracy = move.alwaysHit ? true : this.battle.runEvent('Accuracy', target, pokemon, move, accuracy);
				if (accuracy !== true && !this.battle.randomChance(accuracy, 100)) {
					if (!move.spreadHit) this.battle.attrLastMove('[miss]');
					this.battle.add('-miss', pokemon, target);
					if (pokemon.hasItem('blunderpolicy') && pokemon.useItem()) this.battle.boost({spe: 2}, pokemon);
					results.push(false);
				} else {
					results.push(true);
				}
			}
			return results;
		},
		applyRecoilDamage(damageDealt, move, pokemon) {
			if (!move.struggleRecoil && this.battle.effect?.id === 'substitute') return null;
			return BattleActions.prototype.applyRecoilDamage.call(this, damageDealt, move, pokemon);
		},
		hitStepMoveHitLoop(targets, pokemon, move) {
			if (Array.isArray(move.multihit) && move.multihit[0] === 2 && move.multihit[1] === 5) {
				move.multihit = this.battle.sample([2, 2, 3, 3, 4, 5]);
			}
			return BattleActions.prototype.hitStepMoveHitLoop.call(this, targets, pokemon, move);
		},
		modifyDamage(baseDamage, pokemon, target, move, suppressMessages = false) {
			if (pokemon !== target || move.type !== '???') {
				return BattleActions.prototype.modifyDamage.call(this, baseDamage, pokemon, target, move, suppressMessages);
			}
			let damage = baseDamage + 2;
			if (pokemon.status === 'brn' && !pokemon.hasAbility('guts')) damage = this.battle.modify(damage, 0.5);
			return Math.max(1, this.battle.runEvent('ModifyDamage', pokemon, target, move, damage));
		},
		getDamage(source, target, move, suppressMessages = false) {
			if (typeof move === 'string') move = this.dex.getActiveMove(move);
			if (typeof move === 'number' || move.ohko || move.damageCallback || move.damage ||
				(move.willCrit !== undefined && !source.volatiles['laserfocus'] && !source.hasAbility('merciless'))) {
				return BattleActions.prototype.getDamage.call(this, source, target, move, suppressMessages);
			}
			if (!target.runImmunity(move, !suppressMessages)) return false;

			const category = this.battle.getCategory(move);
			let basePower: number | false | null = move.basePower;
			if (move.basePowerCallback) basePower = move.basePowerCallback.call(this.battle, source, target, move);
			if (!basePower) return basePower === 0 ? undefined : basePower;
			basePower = this.battle.clampIntRange(basePower, 1);

			let critRatio = this.battle.runEvent('ModifyCritRatio', source, target, move, move.critRatio || 0);
			critRatio = this.battle.clampIntRange(critRatio, 0, 5);
			const critMult = [0, 16, 8, 4, 3, 2];
			const moveHit = target.getMoveHitData(move);
			if (source.removeVolatile('laserfocus')) {
				moveHit.crit = true;
			} else if (source.hasAbility('merciless') && ['psn', 'tox'].includes(target.status)) {
				moveHit.crit = !target.hasAbility(['battlearmor', 'shellarmor']);
			} else {
				moveHit.crit = move.willCrit ?? (!!critRatio && this.battle.randomChance(1, critMult[critRatio]));
				if (moveHit.crit) moveHit.crit = this.battle.runEvent('CriticalHit', target, null, move);
			}

			basePower = this.battle.runEvent('BasePower', source, target, move, basePower, true);
			if (!basePower) return 0;
			basePower = this.battle.clampIntRange(basePower, 1);
			if (move.isMax && (!source.volatiles['dynamax'] || this.dex.moves.get(move.baseMove).isMax)) basePower = 0;

			const dexMove = this.dex.moves.get(move.id);
			if (source.terastallized && (source.terastallized === 'Stellar' ?
				!source.stellarBoostedTypes.includes(move.type) : source.hasType(move.type)) &&
				basePower < 60 && dexMove.priority <= 0 && !dexMove.multihit &&
				!((move.basePower === 0 || move.basePower === 150) && move.basePowerCallback)
			) {
				basePower = 60;
			}

			const attacker = move.overrideOffensivePokemon === 'target' ? target : source;
			const defender = move.overrideDefensivePokemon === 'source' ? source : target;
			const isPhysical = move.category === 'Physical';
			const attackStat = move.overrideOffensiveStat || (isPhysical ? 'atk' : 'spa');
			const defenseStat = move.overrideDefensiveStat || (isPhysical ? 'def' : 'spd');
			const statTable = { atk: 'Atk', def: 'Def', spa: 'SpA', spd: 'SpD', spe: 'Spe' };
			let atkBoosts = attacker.boosts[attackStat];
			let defBoosts = defender.boosts[defenseStat];
			if (move.ignoreOffensive || ((moveHit.crit || move.ignoreNegativeOffensive) && atkBoosts < 0)) atkBoosts = 0;
			if (move.ignoreDefensive || ((moveHit.crit || move.ignorePositiveDefensive) && defBoosts > 0)) defBoosts = 0;

			let attack = attacker.calculateStat(attackStat, atkBoosts, 1, source);
			let defense = defender.calculateStat(defenseStat, defBoosts, 1, target);
			attack = this.battle.runEvent(category === 'Physical' ? 'ModifyAtk' : 'ModifySpA', source, target, move, attack);
			defense = this.battle.runEvent('Modify' + statTable[defenseStat], target, source, move, defense);

			const tr = this.battle.trunc;
			const baseDamage = tr(tr(tr(tr(2 * source.level / 5 + 2) * basePower * attack) / defense) / 50);
			return this.modifyDamage(baseDamage, source, target, move, suppressMessages);
		},
	},
};
