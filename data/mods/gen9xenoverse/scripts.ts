import { Species } from '../../../sim/dex-species';
import { cutDex } from '../gen5xenoverse/pokedex';

export const Scripts: ModdedBattleScriptsData = {
	gen: 9,
	inherit: 'gen9',
	init() {
		for (const id in this.data.Pokedex) {
			const species = this.modData('Pokedex', id);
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
			onModifyMovePriority: -1,
			onModifyMove(move) {
				if (Array.isArray(move.multihit) && move.multihit[0] === 2 && move.multihit[1] === 5) {
					move.multihit = this.sample([2, 2, 3, 3, 4, 5]);
				}
			},
			onModifyCritRatioPriority: -100,
			onModifyCritRatio(critRatio, source, target, move) {
				if (!critRatio || move.willCrit !== undefined) return;
				if (source.volatiles['laserfocus'] || (source.hasAbility('merciless') && ['psn', 'tox'].includes(target.status))) return 4;
				return this.randomChance(1, [0, 16, 8, 4, 3, 2][Math.min(critRatio, 5)]) ? 4 : 0;
			},
			onChangeSet(set) {
				const species = this.dex.species.get(set.species);
				const item = this.dex.items.get(set.item);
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
};
