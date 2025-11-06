const imageInput = document.getElementById('imageInput');
const topTextInput = document.getElementById('topText');
const bottomTextInput = document.getElementById('bottomText');
const generateButton = document.getElementById('generate');
const downloadButton = document.getElementById('download');
const canvas = document.getElementById('memeCanvas');
const ctx = canvas.getContext('2d');

let image = null;

// Cargar imagen desde el input
imageInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  const reader = new FileReader();
  reader.onload = () => {
    image = new Image();
    image.src = reader.result;
    image.onload = () => {
      canvas.width = image.width;
      canvas.height = image.height;
      drawMeme();
    };
  };
  reader.readAsDataURL(file);
});

// Dibujar el meme con textos
function drawMeme() {
  if (!image) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0);

  const fontSize = Math.floor(canvas.width / 10);
  ctx.font = `${fontSize}px Impact`;
  ctx.fillStyle = 'white';
  ctx.strokeStyle = 'black';
  ctx.lineWidth = 5;
  ctx.textAlign = 'center';

  // Texto superior
  ctx.fillText(topTextInput.value.toUpperCase(), canvas.width / 2, fontSize + 10);
  ctx.strokeText(topTextInput.value.toUpperCase(), canvas.width / 2, fontSize + 10);

  // Texto inferior
  ctx.fillText(bottomTextInput.value.toUpperCase(), canvas.width / 2, canvas.height - 20);
  ctx.strokeText(bottomTextInput.value.toUpperCase(), canvas.width / 2, canvas.height - 20);
}

// Generar el meme al hacer clic
generateButton.addEventListener('click', drawMeme);

// Descargar el meme
downloadButton.addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = 'meme.png';
  link.href = canvas.toDataURL();
  link.click();
});
