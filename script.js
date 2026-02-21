const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const radius = 60;
const layers = 4;
const delay = 200;

let positions = [];
let index = 0;
let animation = null;

function generateFlowerPositions() {
  let pos = [[centerX, centerY]];

  for (let r = 1; r <= layers; r++) {
    let count = r * 6;
    for (let i = 0; i < count; i++) {
      const angle = (i * Math.PI * 2) / count;
      const x = centerX + r * radius * Math.cos(angle);
      const y = centerY + r * radius * Math.sin(angle);
      pos.push([x, y]);
    }
  }

  return pos;
}

function drawGlowingCircle(x, y, hue) {
  const gradient = ctx.createRadialGradient(x, y, 5, x, y, radius);
  gradient.addColorStop(0, "white");
  gradient.addColorStop(1, `hsl(${hue}, 100%, 50%)`);

  ctx.strokeStyle = gradient;
  ctx.shadowColor = `hsl(${hue}, 100%, 70%)`;
  ctx.shadowBlur = 20;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
}

function drawStep() {
  if (index >= positions.length) {
    clearInterval(animation);
    return;
  }

  const [x, y] = positions[index];
  const hue = (index * 30) % 360;
  drawGlowingCircle(x, y, hue);
  index++;
}

function startDrawing() {
  if (animation) return;
  animation = setInterval(drawStep, delay);
}

function pauseDrawing() {
  clearInterval(animation);
  animation = null;
}

function resetDrawing() {
  pauseDrawing();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  index = 0;
}

positions = generateFlowerPositions();
