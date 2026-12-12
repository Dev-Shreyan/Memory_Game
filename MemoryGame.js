let body = document.querySelector('body');

let howToBtn = document.querySelector("#howTo");
let howToBox = document.querySelector(".howTo");
let startBtn = document.querySelector("#startBtn");

howToBtn.addEventListener("click", function () {
    howToBox.classList.toggle("show");
    
    // Removes focus from the button so Enter/Space won't click it again
    this.blur();

    if (howToBox.classList.contains("show")) {
        howToBtn.innerText = "Close instructions";
    } else {
        howToBtn.innerText = "How to play";
    }
});

let gameSeq = [];
let userSeq = [];

let btns = ["red", "yellow", "green", "blue"];

let started = false;
let level = 0;

let highScore = localStorage.getItem("memoryHighScore") || 0;
let highScoreDisplay = document.querySelector("#highScore");
highScoreDisplay.innerText = `High Score: ${highScore}`;


let h2 = document.querySelector('h2');

startBtn.addEventListener('click', function () {
    if (started == false) {
        body.style.backgroundColor = "rgb(0, 0, 128)";
        console.log("game is started");
        started = true;
        startBtn.style.display = "none";
        h2.innerText = "Watch closely...";

        setTimeout(levelUp, 600);
    }
});

function gameFlash(btn) {
    btn.classList.add('flash');
    setTimeout(function () {
        btn.classList.remove('flash');
    }, 400);
}


function userFlash(btn) {
    btn.classList.add('userflash');
    setTimeout(function () {
        btn.classList.remove('userflash');
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        if (level > highScore) {
            highScore = level;
            localStorage.setItem("memoryHighScore", highScore);
            highScoreDisplay.innerText = `High Score: ${highScore}`;
        }

        h2.innerHTML = `Game over! Your score was <b>${level}</b> <br> Click Start Game to play again`;
        body.style.backgroundColor = "red";
        reset(); 
    }
}

function btnPress() {
    if (!started) return;

    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener('click', btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
    startBtn.style.display = "inline-block"; // Bring back Start button on Game Over
}
