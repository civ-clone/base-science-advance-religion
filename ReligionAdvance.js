"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReligionAdvance = void 0;
const Advance_1 = require("@civ-clone/core-science/Advance");
/**
 * The advance, called `Religion` until 0.1.1, which leaves that name to the faiths themselves. Saves made before then
 * name it `Religion`, which still loads as this with `@civ-clone/core-data-object` 0.1.20 or later.
 */
class ReligionAdvance extends Advance_1.default {
}
exports.ReligionAdvance = ReligionAdvance;
ReligionAdvance.aliases = ['Religion'];
exports.default = ReligionAdvance;
//# sourceMappingURL=ReligionAdvance.js.map