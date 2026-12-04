// Menú adaptable para pantallas pequeñas
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
  const abierto = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', abierto);
});

// Cerrar el menú después de seleccionar una página
document.querySelectorAll('.nav-menu a').forEach((enlace) => {
  enlace.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Validación básica del formulario de contacto
const formulario = document.getElementById('contact-form');
if (formulario) {
  const mensajeEstado = document.getElementById('form-message');

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nombre || !correo || !mensaje) {
      mensajeEstado.textContent = 'Por favor, completa todos los campos.';
      return;
    }

    if (!formatoCorreo.test(correo)) {
      mensajeEstado.textContent = 'Escribe un correo electrónico válido.';
      return;
    }

    mensajeEstado.textContent = '¡Formulario validado correctamente!';
    formulario.reset();
  });
}
