let canvas = document.getElementById("gamecanvas");
let ctx = canvas.getContext("2d")
let x = canvas.height / 2 - 25, y = canvas.width / 2 - 25;
let speed = 10;
let health = 100;
let paused = true

function DrawHealthbar() {

    ctx.fillStyle = "red";
    ctx.fillRect(5, 370, 150 * (health / 100), 20);
}

let score = 0;

let cubex, cubey;
let enemyx, enemyy;
let size = 50;
let keys = {};
let player = { id: "player", color: "#000000ff", };

function Enemycheckcollision() {
    return (
        x < enemyx + size &&
        x + 50 > enemyx &&
        y < enemyy + size &&
        y + 50 > enemyy
    );
}



function Cubecheckcollision() {
    return (
        x < cubex + size &&
        x + 50 > cubex &&
        y < cubey + size &&
        y + 50 > cubey
    );
}


document.addEventListener("keydown", e => { keys[e.key] = true; if (e.key === "p") paused = !paused; });
document.addEventListener("keyup", e => { keys[e.key] = false; })



function newgreen() {
    let size = 50;
    cubex = Math.floor(Math.random() * (canvas.width - size));
    cubey = Math.floor(Math.random() * (canvas.height - size));

};
function newenemy() {
    let size = 50;
    enemyx = Math.floor(Math.random() * (canvas.width - size));
    enemyy = Math.floor(Math.random() * (canvas.height - size));

};

newenemy();
newgreen();
function gameloop() {

    if (paused) {

        ctx.shadowColor = "black";
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 1;
        ctx.shadowBlur = 2;
        ctx.fillStyle = "orange";
        ctx.font = "20px ariel";
        ctx.fillText("The game is paused; Press P to unpause it!!!", canvas.height / 2 - 175, canvas.height / 2);
        requestAnimationFrame(gameloop);
        return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (keys["w"] && y > 0) y -= speed;

    if (keys["s"] && y + 50 < canvas.height) y += speed;

    if (keys["a"] && x > 0) x -= speed;

    if (keys["d"] && x + 50 < canvas.width) x += speed;


    if (keys["b"]) newgreen();






    if (enemyx < x) enemyx += 2;
    if (enemyx > x) enemyx -= 2;
    if (enemyy < y) enemyy += 2;
    if (enemyy > y) enemyy -= 2;
    DrawHealthbar()
    ctx.fillStyle = player.color;
    ctx.fillRect(x, y, 50, 50);


    ctx.fillStyle = "green";
    ctx.fillRect(cubex, cubey, size, size);

    ctx.fillStyle = "red";
    ctx.fillRect(enemyx, enemyy, size, size);

    if (Cubecheckcollision()) {
        score++;
        if (health <= 100) health += 5;
        newgreen();
        document.getElementById("text").innerText = score
    }
    if (Enemycheckcollision()) {
        health -= 10;
        newenemy();
        document.getElementById("text").innerText = score
    }
    if (health <= 0) { document.getElementById("text").innerText = "you died" }
    requestAnimationFrame(gameloop);
}
gameloop();
