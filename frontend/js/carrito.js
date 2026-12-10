import { montarLayout, actualizarContador } from './layout.js';
import { api } from './api.js';
import { exigirSesion } from './sesion.js';
import { esc, precio, toast } from './ui.js';

const tabla = document.getElementById('tabla');
const subtotal = document.getElementById('subtotal');
const finalizar = document.getElementById('finalizar');

function fila(item) {
  return `
    <div class="cart-row" data-id="${item.id}">
      <div class="cart-prod">
        <img src="imgs/${esc(item.imagen)}" alt="${esc(item.nombre)}">
        <div>
          <h3><a href="producto.html?slug=${encodeURIComponent(item.slug)}">${esc(item.nombre)}</a></h3>
          <p class="desc">Talla ${esc(item.talla)}</p>
          <button class="link-green link-btn" type="button" data-accion="remover">Remover</button>
        </div>
      </div>
      <span class="cart-price">${precio(item.precioUnitario)}</span>
      <div class="qty">
        <button type="button" data-accion="mas" aria-label="Más">+</button>
        <span>${item.cantidad}</span>
        <button type="button" data-accion="menos" aria-label="Menos">-</button>
      </div>
      <span class="cart-total">${precio(item.total)}</span>
    </div>`;
}

function pintar(carrito) {
  const encabezado = `
    <div class="cart-head">
      <span>Producto</span>
      <span>Precio</span>
      <span>Cantidad</span>
      <span>Total</span>
    </div>`;
  const vacio = '<p class="cart-empty">Tu carrito está vacío. Elige tu próxima camiseta en Novedades.</p>';
  tabla.innerHTML = encabezado + (carrito.items.length ? carrito.items.map(fila).join('') : vacio);
  subtotal.textContent = precio(carrito.subtotal);
  finalizar.hidden = carrito.items.length === 0;
  actualizarContador(carrito.totalArticulos);
}

async function cargar() {
  try {
    pintar(await api.get('/carrito'));
  } catch (error) {
    if (error.status === 401) {
      location.href = 'iniciar-sesion.html';
      return;
    }
    tabla.innerHTML = '<p class="cart-empty"></p>';
    tabla.firstElementChild.textContent = error.message;
  }
}

tabla.addEventListener('click', async (evento) => {
  const boton = evento.target.closest('[data-accion]');
  if (!boton) return;
  const renglon = boton.closest('.cart-row');
  const id = renglon.dataset.id;
  const actual = Number(renglon.querySelector('.qty span').textContent);

  try {
    if (boton.dataset.accion === 'remover') {
      await api.delete(`/carrito/items/${id}`);
      toast('Producto removido');
      await cargar();
      return;
    }
    const nueva = actual + (boton.dataset.accion === 'mas' ? 1 : -1);
    if (nueva < 1 || nueva > 10) {
      toast('La cantidad debe estar entre 1 y 10', 'error');
      return;
    }
    pintar(await api.patch(`/carrito/items/${id}`, { cantidad: nueva }));
  } catch (error) {
    toast(error.message, 'error');
  }
});

montarLayout('carrito');
if (exigirSesion()) cargar();
