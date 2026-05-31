export class SixEyes {
    constructor() {
        this.name = "SixEyes";
        this.active = false;      // is SixEyes currently activated
        this.energyReduction = 0.99; // reduces energy usage by 99%
    }

    // The main function of SixEyes
    seeAuras(players) {
        if (!this.active) return;

        // Mark all other players as visible via aura
        players.forEach(p => {
            if (p !== this.owner) {
                p.showAura = true; // flag for game.js/draw to render aura
            }
        });
    }

    // calculate reduced cursed energy for a technique
    reduceCursedEnergy(amount) {
        return amount * (1 - this.energyReduction); // 99% reduction if active
    }
}