
const banner       = document.getElementById('bienvenidaBanner');
const cerrarBtn    = document.getElementById('cerrarBanner');
const bienvenidaTxt = document.getElementById('bienvenidaTexto');

const mensajesBienvenida = [
  '👋 ¡Bienvenido a mi portafolio! Explora mis proyectos.',
  '🚀 Semana 3: responsividad, CSS optimizado y JavaScript.',
  '💡 Cada semana, un paso más cerca de ser dev.'
];

let indiceMensaje = 0;

if (banner) {
  banner.addEventListener('click', function (e) {
    if (e.target !== cerrarBtn) {
      indiceMensaje = (indiceMensaje + 1) % mensajesBienvenida.length;
      bienvenidaTxt.textContent = mensajesBienvenida[indiceMensaje];
    }
  });
}

if (cerrarBtn) {
  cerrarBtn.addEventListener('click', function () {
    banner.classList.add('bienvenida-banner--oculto');
  });
}

const btnCambiar   = document.getElementById('btnCambiarTexto');
const sobreMiTexto = document.getElementById('sobreMiTexto');

const textoOriginal  = 'Soy estudiante de desarrollo web, aprendiendo a convertir ideas en productos digitales. Me apasionan Python, el diseño limpio y los videojuegos como Elden Ring y Minecraft.';
const textoMotivacion = '💻 Programo porque quiero crear cosas desde cero. Hay algo mágico en escribir unas líneas y ver cómo cobran vida en la pantalla. El código es mi forma de construir el mundo que imagino.';

let textoAlternado = false;

if (btnCambiar && sobreMiTexto) {
  btnCambiar.addEventListener('click', function () {
    if (!textoAlternado) {

      sobreMiTexto.textContent = textoMotivacion;
      btnCambiar.textContent   = '🔄 Volver al original';
      textoAlternado = true;
    } else {

      sobreMiTexto.textContent = textoOriginal;
      btnCambiar.textContent   = '💡 ¿Por qué programo?';
      textoAlternado = false;
    }
  });
}

const btnVerMas       = document.getElementById('btnVerMas');
const proyectosExtra  = document.getElementById('proyectosExtra');

if (btnVerMas && proyectosExtra) {
  btnVerMas.addEventListener('click', function () {
    const estaVisible = proyectosExtra.classList.toggle('proyectos__extra--visible');


    btnVerMas.textContent = estaVisible
      ? '▲ Ver menos proyectos'
      : '▼ Ver más proyectos';
  });
}


const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', function () {

    const estaAbierto = navMenu.classList.toggle('header__nav--abierto');
    hamburger.classList.toggle('hamburger--abierto');


    hamburger.setAttribute('aria-expanded', estaAbierto);
  });


  const navLinks = navMenu.querySelectorAll('.nav__link');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('header__nav--abierto');
      hamburger.classList.remove('hamburger--abierto');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

console.log('%c[isaac_dev] Portafolio Semana 3 cargado correctamente ✔', 'color: #e8ff47; font-weight: bold; font-size: 14px;');
console.log('Script.js enlazado · DOM manipulado · Interactividad activa');
