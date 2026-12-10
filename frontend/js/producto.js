import { montarLayout, actualizarContador } from './layout.js';
import { api } from './api.js';
import { obtenerSesion, recordarDestino } from './sesion.js';
import { esc, params, precio, toast } from './ui.js';

const contenedor = document.getElementById('producto');
const TALLAS = ['S', 'M', 'L', 'XL', 'XXL'];
let slug = null;
let cantidad = 1;

function pintar(p) {
  document.title = `KingdomJerseys - ${p.nombre}`;
  contenedor.innerHTML = `
    <div class="product-grid">
      <div class="product-left">
        <img src="imgs/${esc(p.imagenDetalle)}" alt="${esc(p.nombre)}">
        <p class="product-copy">${esc(p.descripcion)}</p>
        <p class="free-ship"><img class="ico" src="imgs/iconos/truck-verde.svg" alt=""> ENVÍO GRATIS</p>
      </div>
      <div class="product-right">
        <h1>${esc(p.nombre)}</h1>
        <p class="product-price">${precio(p.precio)}</p>
        <p class="qty-label">Talla</p>
        <select class="co-input" id="talla" aria-label="Talla">
          ${TALLAS.map((t) => `<option value="${t}">${t}</option>`).join('')}
        </select>
        <p class="qty-label">Cantidad</p>
        <div class="qty">
          <button type="button" data-cantidad="1" aria-label="Más">+</button>
          <span id="cantidad">1</span>
          <button type="button" data-cantidad="-1" aria-label="Menos">-</button>
        </div>
        <button class="btn btn-primary btn-wide" type="button" id="agregar">
          <img class="ico" src="imgs/iconos/shopping-bag-blanco.svg" alt="">
          Añadir al carrito
        </button>
        <ul class="product-details">
          <li>Material: ${esc(p.material)}</li>
          <li>Ajuste: ${esc(p.ajuste)}</li>
          <li>Color del artículo: ${esc(p.color)}</li>
        </ul>
      </div>
    </div>`;
}

async function agregar(boton) {
  if (!obtenerSesion()) {
    recordarDestino();
    toast('Inicia sesión para agregar al carrito', 'error');
    setTimeout(() => { location.href = 'iniciar-sesion.html'; }, 900);
    return;
  }
  boton.disabled = true;
  try {
    const talla = document.getElementById('talla').value;
    const carrito = await api.post('/carrito/items', { slug, talla, cantidad });
    actualizarContador(carrito.totalArticulos);
    toast('Camiseta agregada al carrito');
  } catch (error) {
    toast(error.message, 'error');
  } finally {
    boton.disabled = false;
  }
}

contenedor.addEventListener('click', (evento) => {
  const paso = evento.target.closest('[data-cantidad]');
  if (paso) {
    cantidad = Math.min(10, Math.max(1, cantidad + Number(paso.dataset.cantidad)));
    document.getElementById('cantidad').textContent = cantidad;
    return;
  }
  const boton = evento.target.closest('#agregar');
  if (boton) agregar(boton);
});

async function cargar() {
  slug = params().get('slug');
  if (!slug) {
    contenedor.innerHTML = '<p class="sin-resultados">No indicaste qué producto ver.</p>';
    return;
  }
  try {
    pintar(await api.get(`/productos/${encodeURIComponent(slug)}`));
  } catch (error) {
    contenedor.innerHTML = '<p class="sin-resultados"></p>';
    contenedor.firstElementChild.textContent = error.status === 404 ? 'Ese producto no existe.' : error.message;
  }
}

montarLayout('novedades');
cargar();
