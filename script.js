const game = document.getElementById("game");
const shooter = document.getElementById("shooter");
const scoreText = document.getElementById("score");
const livesText = document.getElementById("lives");
const gameOverDiv = document.getElementById("gameOver");
const restartBtn = document.getElementById("restartBtn");

const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");
const shootBtn = document.getElementById("shootBtn");

let score = 0;
let lives = 10;
let shooting = false;
let gameRunning = true;

/* Move shooter */
function move(dx) {
  if(!gameRunning) return;
  let x = shooter.offsetLeft + dx;
  x = Math.max(0, Math.min(game.clientWidth - shooter.offsetWidth, x));
  shooter.style.left = x + "px";
}

/* Keyboard controls */
document.addEventListener("keydown", e => {
  if(!gameRunning) return;
  if (e.key === "ArrowLeft") move(-20);
  if (e.key === "ArrowRight") move(20);
  if (e.key === " ") shoot();
});

/* Touch controls */
leftBtn.addEventListener("touchstart", () => move(-20));
rightBtn.addEventListener("touchstart", () => move(20));

shootBtn.addEventListener("touchstart", () => shooting = true);
shootBtn.addEventListener("touchend", () => shooting = false);

shootBtn.addEventListener("mousedown", () => shooting = true);
shootBtn.addEventListener("mouseup", () => shooting = false);

/* Auto shoot */
setInterval(() => {
  if (shooting && gameRunning) shoot();
}, 300);

/* Shoot */
function shoot() {
  const bullet = document.createElement("div");
  bullet.className = "bullet";
  bullet.style.left = shooter.offsetLeft + shooter.offsetWidth/2 - 6 + "2px";
  bullet.style.bottom = "60px";
  game.appendChild(bullet);

  const moveBullet = setInterval(() => {
    bullet.style.bottom = parseInt(bullet.style.bottom) + 12 + "px";

    document.querySelectorAll(".target").forEach(target => {
      if (hit(bullet, target)) {
        bullet.remove();
        target.classList.add("hit");
        setTimeout(() => target.remove(), 150);
        clearInterval(moveBullet);
        score++;
        scoreText.innerText = "Score: " + score;
      }
    });

    if (parseInt(bullet.style.bottom) > game.clientHeight) {
      bullet.remove();
      clearInterval(moveBullet);
    }
  }, 20);
}

/* Create enemy target */
function createTarget() {
  if(!gameRunning) return;
  const target = document.createElement("div");
  target.className = "target";
  target.innerText = "🔥"    ;  // Emoji for target
  target.style.left = Math.random() * (game.clientWidth - 50) + "px";
  game.appendChild(target);

  const fall = setInterval(() => {
    if(!gameRunning) { target.remove(); clearInterval(fall); return; }
    target.style.top = target.offsetTop + 3 + "px";

    if (target.offsetTop > game.clientHeight) {
      target.remove();
      clearInterval(fall);
      lives--;
      livesText.innerText = "Lives: " + lives;
      if(lives <= 0) endGame(100);
    }
  }, 30);
}

/* Collision detection */
function hit(a, b) {
  const r1 = a.getBoundingClientRect();
  const r2 = b.getBoundingClientRect();
  return !(
    r1.top > r2.bottom ||
    r1.bottom < r2.top ||
    r1.left > r2.right ||
    r1.right < r2.left
  );
}

/* Start game */
const targetInterval = setInterval(createTarget, 1800);

/* End game */
function endGame() {
  gameRunning = false;
  gameOverDiv.classList.remove("hidden");
}

/* Restart game */
restartBtn.addEventListener("click", () => {
  ရမှတ်= 0;
  အသက်= 10;
  scoreText.innerText = "Score: " + score;
  livesText.innerText = "Lives: " + lives;
  document.querySelectorAll(".target").forEach(t => t.remove());
  gameOverDiv.classList.add("hidden");
  gameRunning = true;
});  