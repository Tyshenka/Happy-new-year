  const gifImg = document.querySelector('.gif');
  const countSpan = document.getElementById('gifCount');
  let clicks = 0;

  if (gifImg && countSpan) {
    gifImg.addEventListener('click', () => {
      clicks++;
      countSpan.textContent = clicks;
    });
  }


  const drawCanvas = document.getElementById('drawCanvas');
  const dCtx = drawCanvas.getContext('2d');
  const brushBtn = document.getElementById('brushBtn');
  const eraserBtn = document.getElementById('eraserBtn');
  const clearDrawBtn = document.getElementById('clearDrawBtn');

  let isDrawing = false;
  let isEraser = false;

  // Подгоняем размер холста под размер окна
  function resizeDrawCanvas() {
    // Сохраняем текущий рисунок перед изменением размера окна
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = drawCanvas.width;
    tempCanvas.height = drawCanvas.height;
    if (drawCanvas.width > 0 && drawCanvas.height > 0) {
      tempCanvas.getContext('2d').drawImage(drawCanvas, 0, 0);
    }

    drawCanvas.width = window.innerWidth;
    drawCanvas.height = window.innerHeight;
    dCtx.drawImage(tempCanvas, 0, 0);
  }
  window.addEventListener('resize', resizeDrawCanvas);
  resizeDrawCanvas();

  // Получение координат (поддержка мыши и сенсорных экранов)
  function getCoords(e) {
    if (e.touches && e.touches.length > 0) {
      return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    return { x: e.clientX, y: e.clientY };
  }

  function startDraw(e) {
    isDrawing = true;
    const { x, y } = getCoords(e);
    dCtx.beginPath();
    dCtx.moveTo(x, y);
  }

  function draw(e) {
    if (!isDrawing) return;
    const { x, y } = getCoords(e);

    dCtx.lineCap = 'round';
    dCtx.lineJoin = 'round';

    if (isEraser) {
      // Режим ластика: стирает пиксели до прозрачности
      dCtx.globalCompositeOperation = 'destination-out';
      dCtx.lineWidth = 28;
      dCtx.shadowBlur = 0;
    } else {
      // Режим рисования: золотисто-белая линия со свечением
      dCtx.globalCompositeOperation = 'source-over';
      dCtx.strokeStyle = '#ffdd00';
      dCtx.lineWidth = 4;
      dCtx.shadowColor = '#ff5100';
      dCtx.shadowBlur = 10;
    }

    dCtx.lineTo(x, y);
    dCtx.stroke();
  }

  function stopDraw() {
    isDrawing = false;
    dCtx.closePath();
  }

  // События мыши
  drawCanvas.addEventListener('mousedown', startDraw);
  drawCanvas.addEventListener('mousemove', draw);
  window.addEventListener('mouseup', stopDraw);

  // События для телефонов/планшетов
  drawCanvas.addEventListener('touchstart', startDraw, { passive: false });
  drawCanvas.addEventListener('touchmove', draw, { passive: false });
  window.addEventListener('touchend', stopDraw);

  // Переключение кнопок
  brushBtn.addEventListener('click', () => {
    isEraser = false;
    brushBtn.classList.add('active');
    eraserBtn.classList.remove('active');
    drawCanvas.style.cursor = 'crosshair';
  });

  eraserBtn.addEventListener('click', () => {
    isEraser = true;
    eraserBtn.classList.add('active');
    brushBtn.classList.remove('active');
    drawCanvas.style.cursor = 'cell';
  });

  clearDrawBtn.addEventListener('click', () => {
    dCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
  });
  
// ============================================================
// 1. ТАЙМЕР ДО 1 ЯНВАРЯ 2027
// ============================================================
const targetDate = new Date('2027-01-01T00:00:00');

function updateTimer() {
  const now = new Date();
  let diff = targetDate - now;

  if (diff <= 0) {
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= days * (1000 * 60 * 60 * 24);
  const hours = Math.floor(diff / (1000 * 60 * 60));
  diff -= hours * (1000 * 60 * 60);
  const minutes = Math.floor(diff / (1000 * 60));
  diff -= minutes * (1000 * 60);
  const seconds = Math.floor(diff / 1000);

  document.getElementById('days').textContent = String(days).padStart(2, '0');
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

setInterval(updateTimer, 1000);
updateTimer();

// ============================================================
// 2. ГЕНЕРАЦИЯ ГИРЛЯНДЫ ПО ПЕРИМЕТРУ
// ============================================================
const garlandFrame = document.getElementById('garlandFrame');

function createPerimeterGarland() {
  const colors = ['c1', 'c2', 'c3', 'c4'];

  // Верхний и нижний край: 16 лампочек каждый
  const horizontalCount = 16;
  for (let i = 0; i < horizontalCount; i++) {
    const leftPos = (i + 0.5) / horizontalCount * 100;

    const topBulb = document.createElement('div');
    topBulb.className = `bulb top-bulb ${colors[i % 4]}`;
    topBulb.style.left = leftPos + '%';
    garlandFrame.appendChild(topBulb);

    const bottomBulb = document.createElement('div');
    bottomBulb.className = `bulb bottom-bulb ${colors[(i + 2) % 4]}`;
    bottomBulb.style.left = leftPos + '%';
    garlandFrame.appendChild(bottomBulb);
  }

  // Левый и правый край: 8 лампочек каждый
  const verticalCount = 8;
  for (let i = 0; i < verticalCount; i++) {
    const topPos = (i + 0.5) / verticalCount * 100;

    const leftBulb = document.createElement('div');
    leftBulb.className = `bulb left-bulb ${colors[(i + 1) % 4]}`;
    leftBulb.style.top = topPos + '%';
    garlandFrame.appendChild(leftBulb);

    const rightBulb = document.createElement('div');
    rightBulb.className = `bulb right-bulb ${colors[(i + 3) % 4]}`;
    rightBulb.style.top = topPos + '%';
    garlandFrame.appendChild(rightBulb);
  }
}
createPerimeterGarland();

// ============================================================
// 3. СМЕНА ЦВЕТОВЫХ СХЕМ ГИРЛЯНДЫ
// ============================================================
const colorThemes = [
  { // Классика: красный, жёлтый, зелёный, синий
    name: 'Классика',
    colors: ['#ff2244', '#ffdd00', '#00ff44', '#0099ff']
  },
  { // Тёплые: оранжевый, золото, розовый, фиолетовый
    name: 'Тёплые',
    colors: ['#ff6a00', '#ffd700', '#ff4fa3', '#b56bff']
  },
  { // Ледяные: голубой, белый, бирюзовый, серебро
    name: 'Ледяные',
    colors: ['#7fe9ff', '#ffffff', '#00e5c0', '#c0d8ff']
  },
  { // Неон: маджента, лайм, циан, фиолетовый
    name: 'Неон',
    colors: ['#ff00cc', '#aaff00', '#00fff2', '#8a2bff']
  },
  { // Зимняя сказка: золото, красный, изумруд, синий
    name: 'Сказка',
    colors: ['#ffc94d', '#e63946', '#2ecc71', '#3a86ff']
  }
];

let currentThemeIndex = 0;

function applyColorTheme(index) {
  const theme = colorThemes[index];
  const frame = document.getElementById('garlandFrame');
  frame.style.setProperty('--g-color-1', theme.colors[0]);
  frame.style.setProperty('--g-color-2', theme.colors[1]);
  frame.style.setProperty('--g-color-3', theme.colors[2]);
  frame.style.setProperty('--g-color-4', theme.colors[3]);
}

const colorBtn = document.getElementById('colorBtn');
colorBtn.addEventListener('click', () => {
  currentThemeIndex = (currentThemeIndex + 1) % colorThemes.length;
  applyColorTheme(currentThemeIndex);

  // Небольшая вспышка на кнопке для обратной связи
  colorBtn.style.transform = 'scale(1.25) rotate(20deg)';
  setTimeout(() => { colorBtn.style.transform = ''; }, 250);
});

applyColorTheme(0);

// ============================================================
// 4. СНЕГОПАД НА CANVAS
// ============================================================
const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');

let snowflakes = [];
let snowIntensity = 120;
const MIN_SNOW = 20;
const MAX_SNOW = 350;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Snowflake {
  constructor() {
    this.reset(true);
  }
  reset(initial = false) {
    this.x = Math.random() * canvas.width;
    this.y = initial ? Math.random() * canvas.height : -10;
    this.size = Math.random() * 4 + 1.5;
    this.speedY = Math.random() * 1.5 + 0.5;
    this.speedX = Math.random() * 1 - 0.5;
    this.opacity = Math.random() * 0.6 + 0.3;
    this.wobble = Math.random() * Math.PI * 2;
    this.wobbleSpeed = Math.random() * 0.02 + 0.01;
  }
  update() {
    this.y += this.speedY;
    this.wobble += this.wobbleSpeed;
    this.x += this.speedX + Math.sin(this.wobble) * 0.5;

    if (this.y > canvas.height + 10) {
      this.reset();
    }
    if (this.x > canvas.width + 10) this.x = -10;
    if (this.x < -10) this.x = canvas.width + 10;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
    ctx.shadowColor = 'rgba(200, 220, 255, 0.6)';
    ctx.shadowBlur = 6;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

function adjustSnowCount() {
  const target = snowIntensity;
  if (snowflakes.length < target) {
    while (snowflakes.length < target) {
      snowflakes.push(new Snowflake());
    }
  } else if (snowflakes.length > target) {
    snowflakes.length = target;
  }
}

function animateSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const flake of snowflakes) {
    flake.update();
    flake.draw();
  }
  requestAnimationFrame(animateSnow);
}

adjustSnowCount();
animateSnow();

document.getElementById('snowMore').addEventListener('click', () => {
  snowIntensity = Math.min(MAX_SNOW, snowIntensity + 30);
  adjustSnowCount();
});
document.getElementById('snowLess').addEventListener('click', () => {
  snowIntensity = Math.max(MIN_SNOW, snowIntensity - 30);
  adjustSnowCount();
});

// ============================================================
// 5. ЗАГРУЗКА: тёмный экран → кнопка → сайт
// ============================================================
const preloader = document.getElementById('preloader');
const main = document.getElementById('main');
const startBtn = document.getElementById('startBtn');
const snowControl = document.getElementById('snowControl');
const colorSwitch = document.getElementById('colorSwitch');

startBtn.addEventListener('click', () => {
  preloader.classList.add('hidden');

  setTimeout(() => {
    main.classList.add('visible');
    snowControl.style.opacity = '1';
    colorSwitch.style.opacity = '1';
  }, 1200);
});

// ============================================================
// 6. ПОДАРОК + ПРЕДСКАЗАНИЕ
// ============================================================
const gift = document.getElementById('gift');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const predictionText = document.getElementById('predictionText');

const predictions = [
  'В 2027 году вас ждёт большое путешествие, которое изменит взгляд на мир.',
  'Звезды говорят: год принесёт неожиданную встречу и тёплые воспоминания.',
  'Вас ждёт успех в деле, которое вы давно откладывали. Самое время начать!',
  '2027 год подарит вам новых друзей и яркие впечатления.',
  'Финансовое благополучие уже на пороге — смело идите к цели.',
  'Год будет наполнен творчеством и вдохновением. Доверьтесь своим идеям.',
  'Впереди — время перемен к лучшему и исполнения заветного желания.',
  'Ваша мечта осуществится быстрее, чем вы ожидаете.',
  '2027 год принесёт гармонию в дом и мир в сердце.',
  'Смелый шаг в начале года откроет дверь к большим возможностям.'
];

let lastPredictionIndex = -1;

function getRandomPrediction() {
  let idx;
  do {
    idx = Math.floor(Math.random() * predictions.length);
  } while (idx === lastPredictionIndex && predictions.length > 1);
  lastPredictionIndex = idx;
  return predictions[idx];
}

let isOpening = false;

gift.addEventListener('click', () => {
  if (isOpening) return;
  isOpening = true;

  gift.classList.add('opening');

  setTimeout(() => {
    predictionText.textContent = getRandomPrediction();
    modalOverlay.classList.add('active');
  }, 700);
});

function closeModal() {
  modalOverlay.classList.remove('active');
  setTimeout(() => {
    gift.classList.remove('opening');
    isOpening = false;
  }, 400);
}

modalClose.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
    closeModal();
  }
});