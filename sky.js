const canvas = document.getElementById("sky");
const flash = document.getElementById("flash");
const ctx = canvas.getContext("2d");
const stars = Array.from({ length: 70 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: Math.random() * 1.4 + 0.25,
  s: Math.random() * 0.42 + 0.06,
  a: Math.random(),
  gold: Math.random() > 0.72
}));
let bolt = null;

function size() {
  canvas.width = Math.max(400, window.innerWidth || 400);
  canvas.height = Math.max(640, window.innerHeight || 640);
}
size();
window.addEventListener("resize", size);

function strike() {
  const x = 40 + Math.random() * (canvas.width - 80);
  const pts = [[x, 0]];
  let y = 0;
  let cx = x;
  while (y < canvas.height * 0.72) {
    y += 28 + Math.random() * 36;
    cx += (Math.random() - 0.5) * 46;
    pts.push([cx, y]);
  }
  bolt = pts;
  flash.style.opacity = "0.72";
  setTimeout(() => { flash.style.opacity = "0"; }, 90);
  setTimeout(() => { bolt = null; }, 140);
}
setInterval(strike, 4600);

function frame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const star of stars) {
    star.y += star.s / 120;
    if (star.y > 1) {
      star.y = 0;
      star.x = Math.random();
    }
    ctx.globalAlpha = 0.28 + star.a * 0.72;
    ctx.fillStyle = star.gold ? "#f3d7a1" : "#f7f4ea";
    ctx.beginPath();
    ctx.arc(star.x * canvas.width, star.y * canvas.height, star.r, 0, Math.PI * 2);
    ctx.fill();
  }
  if (bolt) {
    ctx.globalAlpha = 0.95;
    ctx.strokeStyle = "#f4f7ff";
    ctx.lineWidth = 1.6;
    ctx.shadowColor = "#9eb6ff";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    bolt.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(frame);
}
frame();
