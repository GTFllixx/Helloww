const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

let width, height, scale;
let particles = [], stars = [];

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  scale = Math.min(width, height) / 32;
  createStars();
  createHeartParticles();
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// 🌌 Crear estrellas de fondo
function createStars() {
  stars = [];
  for (let i = 0; i < 200; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.2,
      alpha: Math.random(),
      delta: Math.random() * 0.015
    });
  }
}

function drawStars() {
  for (let star of stars) {
    star.alpha += star.delta;
    if (star.alpha <= 0 || star.alpha >= 1) star.delta *= -1;

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
    ctx.fill();
  }
}

// 💖 Función paramétrica del corazón
function heartFunction(t) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);
  return { x, y };
}

// 💞 Crear partículas del corazón
function createHeartParticles() {
  particles = [];
  const numParticles = Math.floor((width * height) / 1500);

  for (let i = 0; i < numParticles; i++) {
    const t = Math.random() * Math.PI * 2;
    const { x, y } = heartFunction(t);

    particles.push({
      x: width / 2 + x * scale + (Math.random() - 0.5) * 10,
      y: height / 2 - y * scale + (Math.random() - 0.5) * 10,
      size: Math.random() * 1.5 + 0.5,
      baseSize: Math.random() * 1.5 + 0.5,
      pulse: Math.random() * 0.05 + 0.01,
      color: `hsl(${Math.random() * 20 + 340}, 100%, 70%)`,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2
    });
  }
}

// ✨ Animación principal
function animate() {
  ctx.clearRect(0, 0, width, height);

  drawStars();

  for (let p of particles) {
    p.x += p.vx;
    p.y += p.vy;

    // Pulso (latido)
    p.size = p.baseSize + Math.sin(Date.now() * p.pulse) * 0.5;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  }

  requestAnimationFrame(animate);
}

animate();
