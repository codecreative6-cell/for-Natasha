// ─── FLOATING PETALS ───
const canvas = document.getElementById('petal-canvas');
const ctx = canvas.getContext('2d');

const COLORS = ['#e8537a','#f472b6','#a78bfa','#fbbf24','#f9a8d4','#c084fc','#fda4af','#fef9c3','#818cf8','#fb923c'];

function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
resize();
window.addEventListener('resize', resize);

const petals = Array.from({ length: 40 }, () => spawnPetal(true));

function spawnPetal(randomY = false) {
  return {
    x: Math.random() * innerWidth,
    y: randomY ? Math.random() * innerHeight : -30,
    r: 4 + Math.random() * 7,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    speed: .4 + Math.random() * .8,
    drift: (Math.random() - .5) * .4,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - .5) * .04,
    alpha: .4 + Math.random() * .5,
    sway: Math.random() * Math.PI * 2,
    swaySpeed: .01 + Math.random() * .02,
  };
}

function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.alpha;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.ellipse(0, 0, p.r, p.r * 1.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let p of petals) {
    p.sway += p.swaySpeed;
    p.y += p.speed;
    p.x += p.drift + Math.sin(p.sway) * .6;
    p.rot += p.rotSpeed;
    if (p.y > canvas.height + 30) Object.assign(p, spawnPetal(false));
    drawPetal(p);
  }
  requestAnimationFrame(animate);
}
animate();

// ─── SCROLL REVEAL ───
const reveals = document.querySelectorAll('.reveal, .stagger');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: .1 });
reveals.forEach(el => io.observe(el));
