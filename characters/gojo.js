import { infinitvoid } from "../domainexpantion/infinitvoid.js";
import { InfinityTechnique } from "../techniques/infinity.js";
import { SixEyes } from "../techniques/sixeyes.js";

export function getGojo(x, y) {
    return {
        x,
        y,
        width: 30,
        height: 50,
        hp: 100,
        maxHp: 100,
        cursedEnergy: 100,
        maxCursedEnergy: 100,
        cursedEnergyColor: "cyan",
        hasCursedEnergy: true,
        state: false, // aura off by default
        speed: 5,
        techniques: [new InfinityTechnique(), new SixEyes()],
        domainexpantion: [infinitvoid]
    };
}