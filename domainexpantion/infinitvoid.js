const MAX_PARTICLES = 200;
let auraParticles = [];

export function infinitvoid(ctx, player) {
    if (!player.hasCursedEnergy || player.cursedEnergy <= 0) return;

    const auraStrength = player.cursedEnergy / player.maxCursedEnergy;
    const alpha = 0.1 + auraStrength * 0.5;

    const radius = 120 + auraStrength * 100;

    ctx.save();

    // =============================
    // Draw containment circle
    // =============================
    ctx.beginPath();
    ctx.arc(player.x, player.y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(0,255,255,0.4)`;
    ctx.lineWidth = 2;
    ctx.stroke();

    // IMPORTANT: redefine path for clipping
    ctx.beginPath();
    ctx.arc(player.x, player.y, radius, 0, Math.PI * 2);
    ctx.clip();

    // =============================
    // Spawn particles
    // =============================
    const spawnCount = Math.floor(2 + auraStrength * 10);

    for (let i = 0; i < spawnCount; i++) {
        if (auraParticles.length < MAX_PARTICLES) {
            auraParticles.push({
                x: player.x,
                y: player.y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                size: 1 + Math.random() * 4,
                life: 30 + Math.random() * 50
            });
        }

        // very small drain
        player.cursedEnergy -= 0.002;
        if (player.cursedEnergy < 0) player.cursedEnergy = 0;
    }

    // =============================
    // Update + draw particles
    // =============================
    for (let i = 0; i < auraParticles.length; i++) {
        const p = auraParticles[i];

        ctx.fillStyle = player.cursedEnergyColor
            ? `rgba(${hexToRgb(player.cursedEnergyColor)},${alpha})`
            : `rgba(0,255,255,${alpha})`;

        ctx.fillRect(p.x, p.y, p.size, p.size);

        p.x += p.vx;
        p.y += p.vy;
        p.life--;

        // recycle particle
        if (p.life <= 0) {
            p.x = player.x;
            p.y = player.y;
            p.vx = (Math.random() - 0.5) * 10;
            p.vy = (Math.random() - 0.5) * 10;
            p.size = 1 + Math.random() * 4;
            p.life = 30 + Math.random() * 50;
        }
    }

    ctx.restore();
}


// =============================
// Helper: Convert color to RGB
// =============================
function hexToRgb(color) {
    const fake = document.createElement("div");
    fake.style.color = color;
    document.body.appendChild(fake);
    const rgb = getComputedStyle(fake).color;
    document.body.removeChild(fake);
    return rgb.match(/\d+,\s*\d+,\s*\d+/)[0];
}