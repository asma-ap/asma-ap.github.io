const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const wrapper = document.getElementById('canvasWrapper');
const image = document.querySelector('#example-img');
const originX = 0.5, originY = 0.5;

const inputA = document.getElementById("val-a");
const inputB = document.getElementById("val-b");
const inputC = document.getElementById("val-c");
const inputD = document.getElementById("val-d");

// State
const matrix =
  [1, 0,
   0, 1];

function init() {
  resizeCanvas();
  if (image.complete) {
    draw();
  } else {
    image.addEventListener('load', draw);
  }
  setupEventListeners();
}

function resizeCanvas() {
  const rect = wrapper.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
}

function draw() {

  // ========== Draw Canvas =============
  const w = canvas.width;
  const h = canvas.height;

  // Bersihkan
  ctx.clearRect(0, 0, w, h);

  // Grid background
  drawGrid(w, h);

  // Hitung transformasi
  const originXpx = originX * w;
  const originYpx = originY * h;

  ctx.save();

  // Pindah ke origin
  ctx.translate(originXpx, originYpx);

  // Apply matrix transform
  ctx.transform(...matrix, 0, 0);

  // Gambar dgn origin di tengah
  ctx.drawImage(image, -image.width/2, -image.height/2, image.width, image.height);

  ctx.restore();

  // ========== Draw GUI =============

  inputA.value = matrix[0];
  inputB.value = matrix[1];
  inputC.value = matrix[2];
  inputD.value = matrix[3];
}

function drawGrid(w, h) {
  ctx.globalAlpha = 0.1;
  ctx.lineWidth = 1;
  
  const originXpx = originX * w;
  const originYpx = originY * h;

  const step = 50;

  for (let x = originXpx; x > 0; x -= step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let x = originXpx; x < w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = originYpx; y > 0; y -= step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  for (let y = originYpx; y < h; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Sumbu origin
  const ox = originX * w;
  const oy = originY * h;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(ox, 0);
  ctx.lineTo(ox, h);
  ctx.moveTo(0, oy);
  ctx.lineTo(w, oy);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
}

function setupEventListeners() {
  [inputA, inputB, inputC, inputD].forEach((input, i) => {
    console.log(input);
    console.log(i);
    input.addEventListener('input', (e) => {
      matrix[i] = input.value;
      draw();
    });
  });
}

function resetTransform() {
  matrix[0] = 1;
  matrix[1] = 0;
  matrix[2] = 0;
  matrix[3] = 1;
  draw();
}

init();
