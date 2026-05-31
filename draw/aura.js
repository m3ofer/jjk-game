let auraOffset = 0;

export function drawCursedEnergyAura(ctx, player) {
    // inside your draw loop

    if (!player.hasCursedEnergy || player.cursedEnergy <= 0) return;

    const baseRadius = 30 + (player.cursedEnergy / player.maxCursedEnergy) * 70;
    const alpha = 0.1 + (player.cursedEnergy / player.maxCursedEnergy) * 0.4;

    ctx.save();
    ctx.translate(player.x, player.y - 20);

    // pixelated wavy effect
    const segments = 24;
    ctx.beginPath();
    for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        const wave = Math.sin(i + auraOffset) * 4; // wavy distortion
        const r = baseRadius + wave;
        const x = r * Math.cos(angle);
        const y = r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();

    ctx.fillStyle = player.cursedEnergyColor
        ? `rgba(${hexToRgb(player.cursedEnergyColor)},${alpha})`
        : `rgba(0,255,255,${alpha})`;
    ctx.fill();
    ctx.restore();

    auraOffset += 0.1; // animate waves
}

// helper to convert color names or hex to rgb
function hexToRgb(color) {
    const fake = document.createElement("div");
    fake.style.color = color;
    document.body.appendChild(fake);
    const rgb = getComputedStyle(fake).color;
    document.body.removeChild(fake);
    return rgb.match(/\d+,\s*\d+,\s*\d+/)[0];
}