import { Utils } from '../../../lib';
import { Items as Parent } from '../gen9xenoverse/items';

export const Items: import('../../../sim/dex-items').ModdedItemDataTable = Utils.deepClone(Parent);
