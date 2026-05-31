export function drawHealthBar(ctx, player) {
    ctx.fillStyle = "gray";
    ctx.fillRect(40, 40, 200, 20);
    ctx.fillStyle = "red";
    ctx.fillRect(40, 40, (player.hp/player.maxHp)*200, 20);
}