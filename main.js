const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let score = 0;
let speed = 2;
let keys = {};

const carImg = new Image();
carImg.src = "img/car.png";

const obstacleImg = new Image();
obstacleImg.src = "img/obstacle.png";

const rewardImg = new Image();
rewardImg.src = "img/reward.png";

const car = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  width: 40,
  height: 60,
  angle: 0,
};

let obstacles = [];
let rewards = [];

function getRandomPos() {
  return {
    x: Math.random() * (canvas.width - 50),
    y: Math.random() * (canvas.height - 50),
  };
}

for (let i = 0; i < 5; i++) {
  obstacles.push({ ...getRandomPos(), width: 40, height: 40 });
  rewards.push({ ...getRandomPos(), width: 30, height: 30 });
}

document.addEventListener("keydown", (e) => (keys[e.key] = true));
document.addEventListener("keyup", (e) => (keys[e.key] = false));

function moveCar() {
  if (keys["Control"]) speed = 4;
  else speed = 2;

  if (keys["ArrowLeft"]) car.angle -= 0.05;
  if (keys["ArrowRight"]) car.angle += 0.05;
  if (keys["ArrowDown"]) car.angle += Math.PI;

  if (keys["ArrowUp"]) {
    car.x += Math.sin(car.angle) * speed;
    car.y -= Math.cos(car.angle) * speed;
  }
}

function checkCollision(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function update() {
  moveCar();

  for (let obs of obstacles) {
    if (checkCollision(car, obs)) {
      alert("💥 Game Over!");
      document.location.reload();
      return;
    }
  }

  rewards = rewards.filter((rw) => {
    if (checkCollision(car, rw)) {
      score++;
      document.getElementById("score").textContent = score;
      return false;
    }
    return true;
  });

  if (rewards.length < 3) {
    rewards.push({ ...getRandomPos(), width: 30, height: 30 });
  }
}

function drawRotatedImage(image, x, y, angle, width, height) {
  ctx.save();
  ctx.translate(x + width / 2, y + height / 2);
  ctx.rotate(angle);
  ctx.drawImage(image, -width / 2, -height / 2, width, height);
  ctx.restore();
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawRotatedImage(carImg, car.x, car.y, car.angle, car.width, car.height);

  for (let obs of obstacles) {
    ctx.drawImage(obstacleImg, obs.x, obs.y, obs.width, obs.height);
  }

  for (let rw of rewards) {
    ctx.drawImage(rewardImg, rw.x, rw.y, rw.width, rw.height);
  }
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
