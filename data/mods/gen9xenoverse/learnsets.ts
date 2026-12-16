import type { MoveSource } from '../../../sim/dex-species';
import { Learnsets as Base } from '../../learnsets';
import { Learnsets as Child } from '../gen5xenoverse/learnsets';
import { cutDex } from '../gen5xenoverse/pokedex';
import { Pokedex } from './pokedex';

export const Learnsets: import('../../../sim/dex-species').ModdedLearnsetDataTable = {};

for (const key in { ...Base, ...Child }) {
	const id = key as keyof typeof Child;
	Learnsets[id] = {};
	if ((!cutDex[id] && !Pokedex[id]) || !Child[id]?.learnset) continue;

	Learnsets[id].learnset = {};
	for (const movekey in Child[id].learnset) {
		const moveid = movekey as IDEntry;
		Learnsets[id].learnset[moveid] = Child[id].learnset[moveid].map(method => ("9" + method.slice(1)) as MoveSource);
	}
	if (Child[id].eventData) {
		Learnsets[id].eventData = Child[id].eventData.map(event => ({ ...event, generation: 9 }));
	}
}
