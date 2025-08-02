// Imagens fundo neon cidade (você pode trocar as URLs)
const backgrounds = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1517511620798-cec17d428bc0?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80',
];

let current = 0;
const bgElement = document.getElementById('background');

function changeBackground() {
  current = (current + 1) % backgrounds.length;
  bgElement.style.backgroundImage = `url('${backgrounds[current]}')`;
}

// Inicializa o fundo
bgElement.style.backgroundImage = `url('${backgrounds[0]}')`;
setInterval(changeBackground, 30000); // troca a cada 30 segundos
