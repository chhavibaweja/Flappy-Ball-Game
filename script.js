const game = document.getElementById("game");
const bird = document.getElementById("bird");
const scoreDisplay = document.getElementById("score");

let birdTop = 200;
let gravity = 4;
let isGameOver = false;
let score = 0;

// Make the bird fall
function fall() {
  if (isGameOver) return;
  birdTop += gravity;
  bird.style.top = birdTop + "px";
  if (birdTop > window.innerHeight - 60) {
    gameOver();
  }
}

// Bird jumps
function jump() {
  if (isGameOver) return;
  birdTop -= 50;
  bird.style.top = birdTop + "px";
}

document.addEventListener("keydown", jump);
document.addEventListener("click", jump);

// Create pipes
function createPipe() {
  if (isGameOver) return;

  const gap = 220;
  const pipeTopHeight = Math.floor(Math.random() * (window.innerHeight - gap - 100)) + 50;
  const pipeBottomHeight = window.innerHeight - pipeTopHeight - gap;

  const pipeTop = document.createElement("div");
  pipeTop.classList.add("pipe", "top");
  pipeTop.style.height = pipeTopHeight + "px";
  pipeTop.style.left = "100vw";

  const pipeBottom = document.createElement("div");
  pipeBottom.classList.add("pipe", "bottom");
  pipeBottom.style.height = pipeBottomHeight + "px";
  pipeBottom.style.left = "100vw";

  game.appendChild(pipeTop);
  game.appendChild(pipeBottom);

  movePipe(pipeTop, pipeBottom);
}

function movePipe(top, bottom) {
  let pipeLeft = window.innerWidth;

  const move = setInterval(() => {
    if (isGameOver) {
      clearInterval(move);
      top.remove();
      bottom.remove();
      return;
    }

    pipeLeft -= 3;
    top.style.left = pipeLeft + "px";
    bottom.style.left = pipeLeft + "px";

    // Collision check
    const birdLeft = 100;
    const birdRight = birdLeft + 60;
    const pipeRight = pipeLeft + 60;

    if (
    birdRight > pipeLeft &&
    birdLeft < pipeRight &&
    (birdTop < top.offsetHeight || birdTop + 60 > window.innerHeight - bottom.offsetHeight)
  ) {
      gameOver();
    }

    // Score
    if (pipeLeft + 60 === 100) {
      score++;
      scoreDisplay.innerText = score;
    }

  }, 20);
}

function gameOver() {
  isGameOver = true;
  alert("Game Over! Your Score: " + score);
  location.reload(); // restart
}

// Start game
setInterval(fall, 20);
setInterval(createPipe, 2000);
