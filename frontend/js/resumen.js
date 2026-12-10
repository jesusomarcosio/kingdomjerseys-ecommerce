import { esc, precio } from './ui.js';

export function resumenCarrito(carrito) {
  const productos = carrito.items.map((item) => `
    <div class="sum-product">
      <div class="sum-img">
        <img src="imgs/${esc(item.imagen)}" alt="${esc(item.nombre)}">
        <span class="sum-badge">${item.cantidad}</span>
      </div>
      <div>
        <h3>${esc(item.nombre)}</h3>
        <p class="sum-price">Talla ${esc(item.talla)} · ${precio(item.total)}</p>
      </div>
    </div>`).join('');
  return `
    ${productos}
    <dl class="sum-lines">
      <div><dt>Subtotal</dt><dd>${precio(carrito.subtotal)}</dd></div>
      <div><dt>Envío</dt><dd>Envío gratis</dd></div>
    </dl>
    <dl class="sum-total">
      <div><dt>Total</dt><dd>${precio(carrito.subtotal)}</dd></div>
    </dl>`;
}

const CLAVE = 'kj_envio';

export function guardarEnvio(envio) {
  sessionStorage.setItem(CLAVE, JSON.stringify(envio));
}

export function leerEnvio() {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE));
  } catch {
    return null;
  }
}

export function borrarEnvio() {
  sessionStorage.removeItem(CLAVE);
}
