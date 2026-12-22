document.addEventListener("DOMContentLoaded", function () {
const welcome = document.getElementById("welcome");
const universe = document.getElementById("universe");
const enter = document.getElementById("enter");

enter.addEventListener("click", function () {
welcome.classList.add("hide");
universe.classList.add("show");
startAnimation();
});

const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");

let width, height;
let stars = [];
let galaxyParticles = [];
let heartParticles = [];
let angle = 0;
let animationStarted = false;

function resize() {
const rect = canvas.getBoundingClientRect();
width = rect.width;
height = rect.height;

const dpr = Math.min(window.devicePixelRatio || 1, 2);
canvas.width = width * dpr;
canvas.height = height * dpr;
ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

createStars();
createHeart();
createGalaxy();

}

function createStars() {
stars = [];
for (let i = 0; i < 250; i++) {
stars.push({
x: Math.random() * width,
y: Math.random() * height,
radius: Math.random() * 1.5 + .3,
alpha: Math.random() * 6,
speed: Math.random() * .025 + .005
});
}
}

function createHeart() {
heartParticles = [];
for (let i = 0; i < 700; i++) {
const t = Math.random() * Math.PI * 2;
heartParticles.push({
x: 16 * Math.pow(Math.sin(t), 3),
y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t)
- 2 * Math.cos(3 * t) - Math.cos(4 * t)),
size: Math.random() * 1.8 + .4,
alpha: Math.random()
});
}
}

function createGalaxy() {
galaxyParticles = [];
for (let i = 0; i < 1200; i++) {
const arm = Math.floor(Math.random() * 4);
const radius = Math.random() * width * .37;
galaxyParticles.push({
angle: arm * Math.PI / 2 + radius * .025 + Math.random() * 1.2,
radius,
size: Math.random() * 1.5 + .3,
alpha: Math.random() * .8 + .2
});
}
}

function drawStars() {
stars.forEach(star => {
star.alpha += star.speed;
ctx.fillStyle = "rgba(255,255,255,${.25 + Math.abs(Math.sin(star.alpha)) * .75})";
ctx.beginPath();
ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
ctx.fill();
});
}

function drawHeart() {
const cx = width / 2;
const cy = height * .37;
const scale = Math.min(width * .009, 4);

heartParticles.forEach(p => {
  const pulse = 1 + Math.sin(Date.now() * .003) * .04;
  ctx.fillStyle = `rgba(255,160,230,${p.alpha})`;
  ctx.shadowBlur = 8;
  ctx.shadowColor = "#ff00b7";
  ctx.beginPath();
  ctx.arc(cx + p.x * scale * pulse, cy + p.y * scale * pulse,
    p.size, 0, Math.PI * 2);
  ctx.fill();
});
ctx.shadowBlur = 0;

}

function drawGalaxy() {
ctx.save();
ctx.translate(width / 2, height * .72);
ctx.rotate(angle);

galaxyParticles.forEach(p => {
  const x = Math.cos(p.angle) * p.radius;
  const y = Math.sin(p.angle) * p.radius * .27;
  ctx.fillStyle = `rgba(235,210,255,${p.alpha})`;
  ctx.beginPath();
  ctx.arc(x, y, p.size, 0, Math.PI * 2);
  ctx.fill();
});

ctx.restore();
angle += .0015;

}

function animate() {
if (!animationStarted) return;
ctx.clearRect(0, 0, width, height);
drawStars();
drawGalaxy();
drawHeart();
requestAnimationFrame(animate);
}

function startAnimation() {
if (animationStarted) return;
animationStarted = true;
resize();
animate();
}

window.addEventListener("resize", function () {
if (animationStarted) resize();
});
});
