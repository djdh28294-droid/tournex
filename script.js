// --- Фильтр турниров ---
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');

filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    filters.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const mode = btn.dataset.filter;
    cards.forEach((card) => {
      const show = mode === 'all' || card.dataset.mode === mode;
      card.classList.toggle('hide', !show);
    });
  });
});

// --- Окно заявки ---
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const regForm = document.getElementById('regForm');
const fFormat = document.getElementById('fFormat');
const formResult = document.getElementById('formResult');

document.querySelectorAll('.join-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    fFormat.value = btn.dataset.format || '5x5';
    formResult.classList.remove('show');
    formResult.textContent = '';
    modal.classList.add('open');
  });
});

function hideModal() {
  modal.classList.remove('open');
}

closeModal.addEventListener('click', hideModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) hideModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('open')) hideModal();
});

regForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('fName').value.trim();
  const tg = document.getElementById('fTg').value.trim();
  const id = document.getElementById('fId').value.trim();
  const format = fFormat.value;
  if (!name || !tg || !id) return;

  formResult.textContent =
    'Заявка принята (демо): ' + name + ' (' + format + '), ' + tg +
    '. На следующем шаге подключим реальную отправку заявок организатору.';
  formResult.classList.add('show');
  regForm.reset();
  fFormat.value = format;
});

// --- Новогодний снег ---
const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');
const snowBtn = document.getElementById('snowBtn');

let snowOn = true;
try {
  if (localStorage.getItem('tournex_snow') === 'off') snowOn = false;
} catch (e) {}

let width = 0;
let height = 0;
const flakes = [];

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

for (let i = 0; i < 45; i++) {
  flakes.push({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 1.2 + Math.random() * 2.6,
    vy: 0.45 + Math.random() * 1.1,
    vx: (Math.random() - 0.5) * 0.4,
    a: 0.25 + Math.random() * 0.55
  });
}

let rafId = null;

function drawSnow() {
  if (!snowOn) return;
  ctx.clearRect(0, 0, width, height);
  for (const f of flakes) {
    f.y += f.vy;
    f.x += f.vx;
    if (f.y > height) { f.y = -4; f.x = Math.random() * width; }
    if (f.x > width) f.x = 0;
    if (f.x < 0) f.x = width;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(224, 242, 254, ' + f.a + ')';
    ctx.fill();
  }
  rafId = requestAnimationFrame(drawSnow);
}

function updateSnowBtn() {
  snowBtn.classList.toggle('active', snowOn);
  snowBtn.textContent = snowOn ? '❄ Снег' : '❄ Снег: выкл';
}

snowBtn.addEventListener('click', () => {
  snowOn = !snowOn;
  try { localStorage.setItem('tournex_snow', snowOn ? 'on' : 'off'); } catch (e) {}
  updateSnowBtn();
  if (snowOn) {
    if (!rafId) drawSnow();
  } else {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    ctx.clearRect(0, 0, width, height);
  }
});

updateSnowBtn();
if (snowOn) drawSnow();
// КОНЕЦ SCRIPT.JS
