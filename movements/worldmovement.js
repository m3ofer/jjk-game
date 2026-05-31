// movements/worldmovement.js

export const GROUND_Y = window.innerHeight - 100; // ground level

export function applyWorldMovement(player, keys) {
    // horizontal movement
    if (keys["ArrowLeft"] || keys["KeyA"]) player.x -= player.speed;
    if (keys["ArrowRight"] || keys["KeyD"]) player.x += player.speed;

    // gravity + ground check
    if (!player.vy) player.vy = 0; // initialize vertical speed

    if (player.y + player.height / 2 < GROUND_Y) {
        player.vy += 0.5; // gravity
        player.onGround = false;
    } else {
        player.vy = 0;
        player.y = GROUND_Y - player.height / 2;
        player.onGround = true;
    }

    // apply vertical velocity
    player.y += player.vy;
}