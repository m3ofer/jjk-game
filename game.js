import { drawStickman } from "./draw/stickman.js";
import { drawHealthBar } from "./draw/healthbar.js";
import { drawCursedEnergyBar } from "./draw/cursedenergybar.js";
import { drawCursedEnergyAura } from "./draw/aura.js";
import { movePlayer } from "./movements/stickmanmovement.js";
import { applyWorldMovement } from "./movements/worldmovement.js";
import { getGojo } from "./characters/gojo.js";
import { getSukuna } from "./characters/sukuna.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const gojoEnemy = getGojo(500, 200); // x, y position on canvas
gojoEnemy.state = true;               // aura on by default

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

let player = null;
let gameStarted = false;

const keys = {};
window.addEventListener("keydown", e => keys[e.code] = true);
window.addEventListener("keyup", e => keys[e.code] = false);

document.getElementById("startBtn").addEventListener("click", () => {
    const character = document.getElementById("characters").value;
    if (character === "gojo") player = getGojo(canvas.width/2, canvas.height/2);
    if (character === "sukuna") player = getSukuna(canvas.width/2, canvas.height/2);
    gameStarted = true;
});

function update() {
    if (!player) return;
    movePlayer(player, keys, canvas);
    applyWorldMovement(player, keys);
}

function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if (player) {
        const shrine = player.techniques.find(t => t.name === "Shrine");
        const infinity = player.techniques.find(t => t.name === "Infinity");
        if (player.domain && player.domainexpantion) {
            player.domainexpantion.forEach(domainFn => {
                domainFn(ctx, player);
            });
        }
        drawStickman(ctx, player);
        drawHealthBar(ctx, player);
        drawCursedEnergyBar(ctx, player);
        if(player.state){
            drawCursedEnergyAura(ctx, player);
        }
 
        if (shrine) {
            shrine.update(ctx);
        }
        if (infinity) {
            infinity.runFunctions(player, [/* list of other players or enemies */]);
            infinity.update(ctx);
        }
        // draw enemy
        if(gojoEnemy) {
            drawGojoEnemy(ctx, gojoEnemy);
        }
    }
}
// in your draw function or a separate drawEnemy function
function drawGojoEnemy(ctx, enemy) {
    if (!enemy) return;

    // draw the stickman
    drawStickman(ctx, enemy);

    // draw health bar
    drawHealthBar(ctx, enemy);

    // draw cursed energy bar
    drawCursedEnergyBar(ctx, enemy);

    // draw aura if active
    if (enemy.state) {
        drawCursedEnergyAura(ctx, enemy);
    }

    // draw InfinityTechnique orbs if they exist
    const infinity = enemy.techniques.find(t => t.name === "Infinity");
    if (infinity) {
        infinity.update(ctx); // draws blue, red, purple circles
    }
}
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}
window.addEventListener("keydown", (e) => {
    // existing Space handling
    if (e.code === "Space") {
        const value = prompt("Enter 0 to turn off aura, 1 to turn it on:").trim();
        if (!value) return;

        if (value === "0") player.state = false;  // disables the aura
        else if (value === "1") player.state = true;   // enables the aura
        else if (value == "d") player.domain = true;
        else if (value == "-d") player.domain = false;

        return; // exit here so we don’t run other keys below
    }

    // new: Gojo shoot circle
    const infinity = player.techniques.find(t => t.name === "Infinity");
    if (!infinity) return;

    // shoot blue
    if (e.code === "KeyC") infinity.shootCircle(player, "blue");
    // shoot red
    if (e.code === "KeyY") infinity.shootCircle(player, "red");
    // shoot purple (bigger)
    if (e.code === "KeyE") infinity.shootCircle(player, "purple");
});

let defaultEnergy = 20; // initial default energy for slashes

// middle click sets new default energy
canvas.addEventListener("auxclick", (e) => {
    if (e.button !== 1) return; // middle mouse
    const input = prompt("Set default cursed energy for slashes:");
    const energy = Number(input);
    if (isNaN(energy) || energy <= 0) return;
    defaultEnergy = energy; // store as new default
    alert(`Default cursed energy set to ${defaultEnergy}`);
});

// left click fires slash using the current default energy
canvas.addEventListener("click", (e) => {
    if (!player || !player.techniques) return;
    const shrine = player.techniques.find(t => t.name === "Shrine");
    if (!shrine) return;

    if (player.cursedEnergy < defaultEnergy) {
        alert("Not enough cursed energy!");
        return;
    }

    player.cursedEnergy -= defaultEnergy;

    const dx = e.clientX - player.x;
    const dy = e.clientY - (player.y - 20);
    const dist = Math.sqrt(dx*dx + dy*dy);
    const vx = (dx / dist) * shrine.baseSpeed;
    const vy = (dy / dist) * shrine.baseSpeed;

    shrine.slashes.push({
        x: player.x,
        y: player.y - 20,
        size: shrine.baseSize + defaultEnergy * shrine.sizeScaling,
        vx,
        vy,
        life: shrine.baseLife,
        char: ")"
    });
});
gameLoop();