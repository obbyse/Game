let canvas = document.getElementById("gamecanvas");
let ctx = canvas.getContext("2d")
let x = canvas.height / 2 - 25, y = canvas.width / 2 - 25;
let speed = 10;

let score = 0;

let cubex, cubey;
let size = 50;
let keys = {};
let player = { id: "player", color: "#000000ff", };


function checkgreencollision() {
    return (
        x < cubex + size &&
        x + 50 > cubex &&
        y < cubey + size &&
        y + 50 > cubey
    );
}


document.addEventListener("keydown", e => { keys[e.key] = true; })
document.addEventListener("keyup", e => { keys[e.key] = false; })
function newgreen() {
    let size = 50;
    do {
        cubex = Math.floor(Math.random() * (canvas.width - size));
        cubey = Math.floor(Math.random() * (canvas.height - size));
    } while (
        x < cubex + size &&
        x + 50 > cubex &&
        y < cubey + size &&
        y + 50 > cubey
    );

};

newgreen();
function gameloop() {


    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (keys["w"] && y > 0) y -= speed;

    if (keys["s"] && y + 50 < canvas.height) y += speed;

    if (keys["a"] && x > 0) x -= speed;

    if (keys["d"] && x + 50 < canvas.width) x += speed;


    if (keys["b"]) newgreen();


    ctx.fillStyle = player.color;
    ctx.fillRect(x, y, 50, 50);

    ctx.fillStyle = "green";
    ctx.fillRect(cubex, cubey, size, size);



    if (checkgreencollision()) {
        score++;
        newgreen();
        document.getElementById("text").innerText = score
    }

    requestAnimationFrame(gameloop);
}
gameloop();