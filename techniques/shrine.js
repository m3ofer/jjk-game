import { ShrineDomain } from "../domainexpantion/shrineDomain.js";
export class Shrine {
    constructor() {
        this.name = "Shrine";
        this.active = false;

        // ALL shrine-specific parameters here
        this.baseSize = 20;
        this.sizeScaling = 2;
        this.baseSpeed = 6;
        this.baseLife = 100;
        this.color = "crimson";

        this.slashes = [];
        this.domain = new ShrineDomain();
    }

    // Main technique execution
    run(player, energyAmount, direction = 1) {
        if (!this.active) return;
        if (player.cursedEnergy < energyAmount) return;

        player.cursedEnergy -= energyAmount;

        const size = this.baseSize + energyAmount * this.sizeScaling;

        this.slashes.push({
            x: player.x,
            y: player.y - 20,
            size: size,
            speed: this.baseSpeed,
            direction: direction,
            life: this.baseLife
        });
    }

    update(ctx) {
        for (let i = 0; i < this.slashes.length; i++) {
            const s = this.slashes[i];

            ctx.save();
            ctx.fillStyle = this.color;
            ctx.font = `${s.size}px Arial`;
            ctx.textAlign = "center"; // center horizontally
            ctx.textBaseline = "middle"; // center vertically
            ctx.fillText(s.char, s.x, s.y);
            ctx.restore();

            s.x += s.vx;
            s.y += s.vy;
            s.life--;

            if (s.life <= 0) {
                this.slashes.splice(i, 1);
                i--;
            }
        }
    }

    activateDomain(player) {
        this.domain.activate(player);
    }

    updateDomain(ctx) {
        this.domain.update(ctx);
    }

}