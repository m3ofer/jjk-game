export function drawCursedEnergyBar(ctx, player) {
    if (!player.hasCursedEnergy) return;
    ctx.fillStyle = "gray";
    ctx.fillRect(40, 70, 200, 20);
    ctx.fillStyle = "cyan";
    ctx.fillRect(40, 70, (player.cursedEnergy/player.maxCursedEnergy)*200, 20);
}