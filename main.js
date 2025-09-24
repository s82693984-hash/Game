const gameArea = document.querySelector(".gameArea");
const car = document.querySelector(".car");
const score = document.querySelector(".score");

let keys = { ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false };
let player = { speed: 5, score: 0, start: false };

// Tugmalarni tinglash
document.addEventListener("keydown", e => {
  e.preventDefault();
  keys[e.key] = true;
});
document.addEventListener("keyup", e => {
  e.preventDefault();
  keys[e.key] = false;
});

// O'yinni boshlash
function startGame() {
  player.start = true;
  player.score = 0;

  // Yo'l chiziqlarini yaratish
  for (let i = 0; i < 5; i++) {
    let line = document.createElement("div");
    line.classList.add("line");
    line.y = i * 150;
    line.style.top = line.y + "px";
    gameArea.appendChild(line);
  }

  // Dushman mashinalar
  for (let i = 0; i < 3; i++) {
    let enemy = document.createElement("div");
    enemy.classList.add("enemy");
    enemy.y = (i + 1) * 350 * -1;
    enemy.style.top = enemy.y + "px";
    enemy.style.left = Math.floor(Math.random() * 350) + "px";
    gameArea.appendChild(enemy);
  }

  window.requestAnimationFrame(playGame);
}

function moveLines() {
  let lines = document.querySelectorAll(".line");
  lines.forEach(line => {
    if (line.y >= 600) {
      line.y -= 750;
    }
    line.y += player.speed;
    line.style.top = line.y + "px";
  });
}

function moveEnemies(carRect) {
  let enemies = document.querySelectorAll(".enemy");
  enemies.forEach(enemy => {
    let enemyRect = enemy.getBoundingClientRect();
    if (
      !(
        carRect.top > enemyRect.bottom ||
        carRect.bottom < enemyRect.top ||
        carRect.right < enemyRect.left ||
        carRect.left > enemyRect.right
      )
    ) {
      player.start = false;
      alert("Game Over! Score: " + player.score);
      window.location.reload();
    }

    if (enemy.y >= 600) {
      enemy.y = -200;
      enemy.style.left = Math.floor(Math.random() * 350) + "px";
    }
    enemy.y += player.speed;
    enemy.style.top = enemy.y + "px";
  });
}

function playGame() {
  if (player.start) {
    let carRect = car.getBoundingClientRect();

    moveLines();
    moveEnemies(carRect);

    let area = gameArea.getBoundingClientRect();
    if (keys.ArrowUp && car.offsetTop > 0) car.style.top = car.offsetTop - player.speed + "px";
    if (keys.ArrowDown && car.offsetTop < area.height - 120) car.style.top = car.offsetTop + player.speed + "px";
    if (keys.ArrowLeft && car.offsetLeft > 0) car.style.left = car.offsetLeft - player.speed + "px";
    if (keys.ArrowRight && car.offsetLeft < area.width - 50) car.style.left = car.offsetLeft + player.speed + "px";

    player.score++;
    score.innerText = "Score: " + player.score;

    window.requestAnimationFrame(playGame);
  }
}

startGame();
