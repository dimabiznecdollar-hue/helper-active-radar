const canvas = document.getElementById("sky");
const flash = document.getElementById("flash");
const ctx = canvas.getContext("2d");
const stars = Array.from({ length: 48 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: Math.random() * 1.3 + 0.3,
  s: Math.random() * 0.35 + 0.08,
  a: Math.random()
}));

function size() {
  canvas.width = 380;
  canvas.height = 560;
}
size();

function frame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const star of stars) {
    star.y += star.s / 100;
    if (star.y > 1) star.y = 0;
    ctx.globalAlpha = 0.35 + star.a * 0.65;
    ctx.fillStyle = "#f3d7a1";
    ctx.beginPath();
    ctx.arc(star.x * canvas.width, star.y * canvas.height, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(frame);
}
frame();

setInterval(() => {
  flash.style.opacity = "0.55";
  setTimeout(() => { flash.style.opacity = "0"; }, 90);
}, 4200);
