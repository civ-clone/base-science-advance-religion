import Advance from '@civ-clone/core-science/Advance';
/**
 * The advance, called `Religion` until 0.1.1, which leaves that name to the faiths themselves. Saves made before then
 * name it `Religion`, which still loads as this with `@civ-clone/core-data-object` 0.1.20 or later.
 */
export declare class ReligionAdvance extends Advance {
    static readonly aliases: string[];
}
export default ReligionAdvance;
