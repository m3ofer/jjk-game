import { ShrineDomain } from "../domainexpantion/shrineDomain.js";
import { Shrine } from "../techniques/shrine.js";

export function getSukuna(x, y) {
    return {
        x,
        y,
        width: 30,
        height: 50,
        hp: 100,
        maxHp: 100,
        cursedEnergy: 2000,
        maxCursedEnergy: 2000,
        cursedEnergyColor: "crimson",
        hasCursedEnergy: true,
        state: false, // aura off by default
        speed: 5,
        techniques: [new Shrine()],
        domainexpantion: [ShrineDomain]
    };
}