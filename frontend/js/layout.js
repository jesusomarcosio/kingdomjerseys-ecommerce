import { api } from './api.js';
import { obtenerSesion, cerrarSesion } from './sesion.js';
import { params } from './ui.js';

function cabecera(seccion) {
  const sesion = obtenerSesion();
  const activo = (nombre) => (seccion === nombre ? ' class="active"' : '');
  const accesos = sesion

    ? `<li class="only-mobile"><a href="cuenta.html">Mi cuenta</a></li><li><a href="#" data-salir>Cerrar sesión</a></li>`

    : `<li class="only-mobile"><a href="iniciar-sesion.html">Iniciar sesión</a></li>`;
  return `
    <div class="marquee" aria-label="Avisos de la tienda">
      <div class="marquee-track">
        <div class="marquee-group">
          <span>ENVÍOS A TODO MÉXICO</span>
          <span>TEMPORADA 25/26 YA DISPONIBLE</span>
          <span>PAGA CONTRA ENTREGA</span>
          <span>ENVÍO GRATIS DESDE $500</span>
        </div>
        <div class="marquee-group" aria-hidden="true">
          <span>ENVÍOS A TODO MÉXICO</span>
          <span>TEMPORADA 25/26 YA DISPONIBLE</span>
          <span>PAGA CONTRA ENTREGA</span>
          <span>ENVÍO GRATIS DESDE $500</span>
        </div>
      </div>
    </div>
    <header class="site-header">
      <nav class="site-nav">
        <a class="logo" href="index.html">
          <img src="imgs/logo-corona.svg" alt="">
          <span>KINGDOMJERSEYS</span>
        </a>
        <input type="checkbox" id="menu-toggle" aria-label="Abrir menú">
        <ul class="nav-links">
          <li><a href="novedades.html"${activo('novedades')}>Novedades</a></li>
          <li><a href="novedades.html?categoria=clubes">Clubes</a></li>
          <li><a href="novedades.html?categoria=selecciones">Selecciones</a></li>
          <li><a href="novedades.html?categoria=studio">Studio</a></li>
          ${accesos}
        </ul>
        <div class="nav-tools">
          <form class="nav-search" id="buscador" role="search">
            <img class="ico" src="imgs/iconos/search-ink.svg" alt="">
            <input type="text" name="buscar" placeholder="Busca tu equipo o camiseta" autocomplete="off">
          </form>

          <a class="nav-icon nav-user" href="${sesion ? 'cuenta.html' : 'iniciar-sesion.html'}" aria-label="Cuenta">

            <img class="ico" src="imgs/iconos/user-round-ink.svg" alt="">
          </a>
          <a class="nav-icon" href="carrito.html" aria-label="Carrito">
            <img class="ico" src="imgs/iconos/shopping-bag-ink.svg" alt="">
            <span id="contador-carrito">(0)</span>
          </a>
          <label class="menu-btn" for="menu-toggle">
            <img class="ico" src="imgs/iconos/menu-ink.svg" alt="">
          </label>
        </div>
      </nav>
    </header>`;
}

function pie() {
  return `
    <footer>
      <div class="footer-top">
        <div>
          <p class="footer-brand">KINGDOMJERSEYS</p>
          <p class="footer-tag">Fútbol en la piel. Historia en cada hilo.</p>
          <p class="footer-note">
            Tienda independiente de camisetas y diseños inspirados en la cultura del fútbol. Sin afiliación oficial con clubes o selecciones.
          </p>
          <div class="footer-social">
            <a href="https://www.instagram.com/kingdomjerseys.mx/" target="_blank" rel="noopener" aria-label="Instagram">
              <img class="ico" src="imgs/iconos/instagram-hueso.svg" alt="">
            </a>

          </div>
        </div>
        <div class="footer-col">
          <h5>LA TIENDA</h5>
          <ul>
            <li><a href="novedades.html">Novedades</a></li>
            <li><a href="novedades.html?categoria=clubes">Camisetas de clubes</a></li>
            <li><a href="novedades.html?categoria=selecciones">Selecciones</a></li>
            <li><a href="novedades.html?categoria=studio">Kingdom Studio</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h5>TE AYUDAMOS</h5>
          <ul>

            <li><a href="ayuda.html#envios">Envíos y entregas</a></li>
            <li><a href="ayuda.html#cambios">Cambios y devoluciones</a></li>
            <li><a href="ayuda.html#tallas">Guía de tallas</a></li>
            <li><a href="ayuda.html#faq">Preguntas frecuentes</a></li>
            <li><a href="ayuda.html#contacto">Contacto</a></li>

          </ul>
        </div>
        <div class="footer-col">
          <h5>KINGDOMJERSEYS</h5>
          <ul>

            <li><a href="historia.html">Nuestra historia</a></li>
            <li><a href="https://www.instagram.com/kingdomjerseys.mx/" target="_blank" rel="noopener">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 kingdomjerseys. Todos los precios incluyen IVA.</span>
        <nav>

          <a href="ayuda.html#privacidad">Privacidad</a>
          <a href="ayuda.html#cookies">Cookies</a>
          <a href="ayuda.html#condiciones">Condiciones de compra</a>
        </nav>
        <span>México / MX $</span>
      </div>
    </footer>`;
}

const BENEFICIOS = `
  <section class="benefits">
    <div class="wrap benefits-grid">
      <div class="benefit">
        <img class="ico" src="imgs/iconos/truck-verde.svg" alt="">
        <h4>Directo a tu puerta</h4>
        <p>Envío gratis desde $500 en todo México. Entrega en 3–5 días hábiles.</p>
      </div>
      <div class="benefit">
        <img class="ico" src="imgs/iconos/refresh-cw-verde.svg" alt="">
        <h4>Cambios sin líos</h4>
        <p>Tienes 30 días para cambiar de talla. Consulta las condiciones de devolución.</p>
      </div>
      <div class="benefit">
        <img class="ico" src="imgs/iconos/ruler-verde.svg" alt="">
        <h4>Encuentra tu talla</h4>
        <p>Medidas reales en cada producto para que tu próxima camiseta te quede bien.</p>
      </div>
      <div class="benefit">
        <img class="ico" src="imgs/iconos/message-circle-verde.svg" alt="">
        <h4>Aquí para ayudarte</h4>
        <p>Te atendemos de lunes a viernes. Escríbenos por Instagram @kingdomjerseys.mx</p>
      </div>
    </div>
  </section>`;

const NEWSLETTER = `
  <section class="newsletter">
    <div>
      <div class="eyebrow">EL MEJOR FICHAJE ES ESTAR DENTRO</div>
      <h3>ÚNETE A KINGDOMJERSEYS.</h3>
      <p>Nuevos lanzamientos, clásicos y fútbol. Sin ruido de más.</p>
    </div>
    <a class="btn btn-light" href="https://www.instagram.com/kingdomjerseys.mx/" target="_blank" rel="noopener">
      Síguenos en Instagram
      <img class="ico" src="imgs/iconos/arrow-right-oscuro.svg" alt="">
    </a>
  </section>`;

export async function actualizarContador(total) {
  const contador = document.getElementById('contador-carrito');
  if (!contador) return;
  if (total !== undefined) {
    contador.textContent = `(${total})`;
    return;
  }
  if (!obtenerSesion()) {
    contador.textContent = '(0)';
    return;
  }
  try {
    const carrito = await api.get('/carrito');
    contador.textContent = `(${carrito.totalArticulos})`;
  } catch {
    contador.textContent = '(0)';
  }
}

export function montarLayout(seccion = '') {
  document.getElementById('cabecera').innerHTML = cabecera(seccion);
  document.getElementById('pie').innerHTML = pie();

  const beneficios = document.getElementById('beneficios');
  if (beneficios) beneficios.innerHTML = BENEFICIOS;
  const newsletter = document.getElementById('newsletter');
  if (newsletter) newsletter.innerHTML = NEWSLETTER;

  const buscador = document.getElementById('buscador');
  buscador.buscar.value = params().get('buscar') ?? '';
  buscador.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const texto = buscador.buscar.value.trim();
    location.href = texto ? `novedades.html?buscar=${encodeURIComponent(texto)}` : 'novedades.html';
  });

  document.querySelector('[data-salir]')?.addEventListener('click', (evento) => {
    evento.preventDefault();
    cerrarSesion();
    location.href = 'index.html';
  });

  actualizarContador();
}
