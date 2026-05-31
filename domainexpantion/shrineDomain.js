// domainexpantion/shrineDomain.js

const CM_TO_PX = 37.8; // 1cm ≈ 37.8px
const DOMAIN_RADIUS_CM = 200;
const DOMAIN_RADIUS = DOMAIN_RADIUS_CM * CM_TO_PX;

let slashes = [];

export function ShrineDomain(ctx, player, targets = []) {
    if (!player || !player.hasCursedEnergy || player.cursedEnergy <= 0) return;

    const auraStrength = player.cursedEnergy / player.maxCursedEnergy;

    // Cursed energy drain per frame
    const drain = 0.5; 
    player.cursedEnergy -= drain;
    if (player.cursedEnergy < 0) player.cursedEnergy = 0;

    const centerX = player.x;
    const centerY = player.y;

    // draw shrine image
    const img = new Image();
    img.src = "assets/shrine.png";
    ctx.drawImage(img, centerX - 200, centerY - 200, 400, 400);

    // spawn slashes
    const spawnRate = 20;
    for (let i = 0; i < spawnRate; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 8 + Math.random() * 6;
        slashes.push({
            x: centerX,
            y: centerY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 60,
            damage: 10 + auraStrength * 20 // damage scales with cursed energy
        });
    }

    // update slashes
    for (let i = 0; i < slashes.length; i++) {
        const s = slashes[i];

        // draw slash
        ctx.strokeStyle = "crimson";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 2, s.y - s.vy * 2);
        ctx.stroke();

        s.x += s.vx;
        s.y += s.vy;
        s.life--;

        const dx = s.x - centerX;
        const dy = s.y - centerY;
        const dist = Math.sqrt(dx*dx + dy*dy);

        // deal damage to targets within radius
        targets.forEach(t => {
            const tdx = t.x - s.x;
            const tdy = t.y - s.y;
            const tDist = Math.sqrt(tdx*tdx + tdy*tdy);
            if (tDist < 20) { // hit radius
                t.hp -= s.damage;
                if (t.hp < 0) t.hp = 0;
            }
        });

        // remove slash if dead or out of domain
        if (s.life <= 0 || dist > DOMAIN_RADIUS) {
            slashes.splice(i, 1);
            i--;
        }
    }
}