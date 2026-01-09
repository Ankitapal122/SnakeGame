// -----------------------------
// ⚡ Game Constants & Variables
// -----------------------------
let inputDir = { x: 0, y: 0 }; 
const foodSound = new Audio('music/food.mp3');
const gameOverSound = new Audio('music/gameover.mp3');
const moveSound = new Audio('music/move.mp3');
const musicSound = new Audio('music/music.mp3');

let speed = 12;        // smoother & enjoyable speed
let score = 0;
let lastPaintTime = 0;

let snakeArr = [
    { x: 13, y: 15 }
];

let food = { x: 6, y: 7 };


// --------------------------------
// ⚡ Main Game Loop Function
// --------------------------------
function main(ctime) {
    window.requestAnimationFrame(main);
    
    if ((ctime - lastPaintTime) / 1000 < 1 / speed) return;

    lastPaintTime = ctime;
    gameEngine();
}


// --------------------------------
// ⚡ Collision Function
// --------------------------------
function isCollide(snake) {

    // Colliding into yourself
    for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) return true;
    }

    // Colliding with wall
    if (snake[0].x >= 18 || snake[0].x <= 0 || snake[0].y >= 18 || snake[0].y <= 0)
        return true;

    return false;
}


// --------------------------------
// ⚡ Main Game Engine
// --------------------------------
function gameEngine() {

    // 🔥 1. Handle Collision
    if (isCollide(snakeArr)) {
        gameOverSound.play();
        musicSound.pause();
        inputDir = { x: 0, y: 0 };

        setTimeout(() => {
            alert("💀 Game Over! Ek aur try karo 😊");
            musicSound.play();
        }, 200);

        snakeArr = [{ x: 13, y: 15 }];
        score = 0;
        scoreBox.innerHTML = "Score: " + score;
    }


    // 🔥 2. Food Eating Logic
    if (snakeArr[0].x === food.x && snakeArr[0].y === food.y) {
        foodSound.play();
        score++;

        // HiScore Update
        if (score > hiscoreval) {
            hiscoreval = score;
            localStorage.setItem("hiscore", JSON.stringify(hiscoreval));
            hiscoreBox.innerHTML = "HiScore: " + hiscoreval;
        }

        scoreBox.innerHTML = "Score: " + score;

        snakeArr.unshift({
            x: snakeArr[0].x + inputDir.x,
            y: snakeArr[0].y + inputDir.y
        });

        let a = 2, b = 16;
        food = {
            x: Math.round(a + (b - a) * Math.random()),
            y: Math.round(a + (b - a) * Math.random())
        };
    }


    // 🔥 3. Move Snake
    for (let i = snakeArr.length - 2; i >= 0; i--) {
        snakeArr[i + 1] = { ...snakeArr[i] };
    }

    snakeArr[0].x += inputDir.x;
    snakeArr[0].y += inputDir.y;


    // 🔥 4. Display Snake & Food
    board.innerHTML = "";

    // 🐍 Snake draw
    snakeArr.forEach((e, index) => {
        let snakeElement = document.createElement('div');
        snakeElement.style.gridRowStart = e.y;
        snakeElement.style.gridColumnStart = e.x;

        if (index === 0) snakeElement.classList.add('head');
        else snakeElement.classList.add('snake');

        board.appendChild(snakeElement);
    });

    // 🍎 Food draw
    let foodElement = document.createElement('div');
    foodElement.style.gridRowStart = food.y;
    foodElement.style.gridColumnStart = food.x;
    foodElement.classList.add('food');
    board.appendChild(foodElement);
}


// --------------------------------
// ⚡ Startup Logic
// --------------------------------

// Smooth background music
musicSound.volume = 0.3;
musicSound.loop = true;
musicSound.play();

// Load HiScore
let hiscore = localStorage.getItem("hiscore");

if (hiscore === null) {
    hiscoreval = 0;
    localStorage.setItem("hiscore", JSON.stringify(hiscoreval));
} else {
    hiscoreval = JSON.parse(hiscore);
    hiscoreBox.innerHTML = "HiScore: " + hiscoreval;
}


// Game Loop
window.requestAnimationFrame(main);


// --------------------------------
// ⚡ Controls (Keyboard)
// --------------------------------
window.addEventListener('keydown', e => {
    moveSound.play();

    switch (e.key) {
        case "ArrowUp":
            inputDir = { x: 0, y: -1 };
            break;

        case "ArrowDown":
            inputDir = { x: 0, y: 1 };
            break;

        case "ArrowLeft":
            inputDir = { x: -1, y: 0 };
            break;

        case "ArrowRight":
            inputDir = { x: 1, y: 0 };
            break;
    }
});
