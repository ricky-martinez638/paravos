// Botón y nota
const abrirBtn = document.getElementById('abrir-btn');
const nota = document.getElementById('nota');

abrirBtn.addEventListener('click', () => {
  nota.classList.add('mostrar');
  abrirBtn.style.display = 'none'; // Ocultar el botón después de abrir
});

// Corazones flotando
const contenedor = document.querySelector('.corazones-flotando');

function crearCorazon() {
  const corazon = document.createElement('div');
  corazon.classList.add('corazon');
  corazon.style.left = Math.random() * window.innerWidth + 'px';
  corazon.style.animationDuration = (4 + Math.random() * 3) + 's';
  corazon.style.width = corazon.style.height = (15 + Math.random() * 20) + 'px';
  contenedor.appendChild(corazon);

  setTimeout(() => corazon.remove(), 7000);
}

setInterval(crearCorazon, 300);
