const canvas = document.getElementById("debesis");
const ctx = canvas.getContext("2d");
let makonaX = 0;
let balonaY = canvas.height;
function uzzimetMakoni(x, y) 
{
  ctx.fillStyle = "white";
  ctx.beginPath();
  ctx.arc(x, y, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x + 20, y - 10, 25, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x + 45, y, 20, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillRect(x - 5, y, 50, 20);
}
function uzzimetBalonu(x, y) 
{
  // Pats gaisa balons
  ctx.beginPath();
  ctx.fillStyle = "red";
  ctx.ellipse(x, y, 25, 35, 0, 0, Math.PI * 2);
  ctx.fill();

  // Gaisa balona grozs
  ctx.fillStyle = "brown";
  ctx.fillRect(x - 10, y + 45, 20, 15);

  // Līnijas, kas savieno gaisa balonu ar grozu
  ctx.strokeStyle = "black";
  ctx.beginPath();
  ctx.moveTo(x - 15, y + 25);
  ctx.lineTo(x - 10, y + 45);
  ctx.moveTo(x + 15, y + 25);
  ctx.lineTo(x + 10, y + 45);
  ctx.stroke();
}
function zimet() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  uzzimetMakoni(makonaX, 80);
  uzzimetBalonu(200, balonaY);

  // Pārvietojam mākoni pa labi
  makonaX += 1;
  if (makonaX > canvas.width + 50) {
    makonaX = -50;
  }

  // Pārvietojam gaisa balonu uz augšu
  balonaY -= 0.5;
  if (balonaY + 80 < 0) {
    balonaY = canvas.height;
  }

  requestAnimationFrame(zimet);
}

zimet();





