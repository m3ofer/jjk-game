// techniques/infinity.js
export class InfinityTechnique {
    constructor() {
        this.name = "Infinity";
        this.active = false;
        this.orbs = []; // moving circle projectiles
        this.baseSpeed = 8;
        this.baseLife = 60;
        this.energyCost = 20; // energy per orb
    }

    // trigger orb shooting
    shootCircle(player, color, energyAmount = this.energyCost) {
        if (!player.hasCursedEnergy || player.cursedEnergy < energyAmount) return;

        player.cursedEnergy -= energyAmount;

        // random angle to shoot outward
        const angle = Math.random() * Math.PI * 2;
        const speed = this.baseSpeed + Math.random() * 2;

        this.orbs.push({
            x: player.x,
            y: player.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: this.baseLife,
            color: color
        });
    }

    update(ctx) {
        for (let i = 0; i < this.orbs.length; i++) {
            const o = this.orbs[i];
            ctx.beginPath();
            ctx.arc(o.x, o.y, 12, 0, Math.PI * 2); // fixed radius
            ctx.fillStyle = o.color;
            ctx.fill();

            o.x += o.vx;
            o.y += o.vy;
            o.life--;

            if (o.life <= 0) {
                this.orbs.splice(i, 1);
                i--;
            }
        }
    }

    runFunctions(player) {
        // optional if you want automatic effects per frame
    }
}