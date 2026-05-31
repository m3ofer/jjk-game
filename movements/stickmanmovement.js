export function movePlayer(player, keys, canvas) {
    // horizontal
    if (keys["ArrowLeft"]) player.x -= player.speed;
    if (keys["ArrowRight"]) player.x += player.speed;

    // vertical only if flying
    if (player.flying) {
        if (keys["ArrowUp"]) player.y -= player.speed;
        if (keys["ArrowDown"]) player.y += player.speed;
    }

    // keep inside canvas
    player.x = Math.max(20, Math.min(canvas.width - 20, player.x));
    player.y = Math.max(50, Math.min(canvas.height - 20, player.y));
}