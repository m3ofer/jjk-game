
export function drawStickman(ctx, player) {
    // draw aura first if any

ctx.strokeStyle = player.cursedEnergyColor || "white";
    ctx.lineWidth = 3;
    // head
    ctx.beginPath();
    ctx.arc(player.x, player.y - 40, 15, 0, Math.PI*2);
    ctx.stroke();
    // body
    ctx.beginPath();
    ctx.moveTo(player.x, player.y - 25);
    ctx.lineTo(player.x, player.y + 20);
    ctx.stroke();
    // arms
    ctx.beginPath();
    ctx.moveTo(player.x - 20, player.y - 10);
    ctx.lineTo(player.x + 20, player.y - 10);
    ctx.stroke();
    // legs
    ctx.beginPath();
    ctx.moveTo(player.x, player.y + 20);
    ctx.lineTo(player.x - 15, player.y + 50);
    ctx.moveTo(player.x, player.y + 20);
    ctx.lineTo(player.x + 15, player.y + 50);
    ctx.stroke();
}