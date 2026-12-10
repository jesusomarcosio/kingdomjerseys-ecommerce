import { montarLayout } from './layout.js';
import { api } from './api.js';
import { exigirSesion } from './sesion.js';
import { esc, fechaCorta, precio, toast } from './ui.js';

const lista = document.getElementById('lista');

function pedido(p) {
  return `
    <article class="pedido" data-id="${p.id}">
      <div class="pedido-cabecera">
        <strong>Orden #${p.id}</strong>
        <span>${fechaCorta(p.fecha)}</span>
        <span>${esc(p.estado)}</span>
        <span>${p.articulos} ${p.articulos === 1 ? 'artículo' : 'artículos'}</span>
        <strong>${precio(p.total)}</strong>
        <button class="link-green link-btn" type="button" data-ver>Ver detalle</button>
      </div>
      <ul class="pedido-detalle" hidden></ul>
    </article>`;
}

async function cargar() {
  try {
    const pedidos = await api.get('/pedidos');
    lista.innerHTML = pedidos.length
      ? pedidos.map(pedido).join('')
      : '<p class="cart-empty">Todavía no tienes pedidos. Elige tu primera camiseta en Novedades.</p>';
  } catch (error) {
    if (error.status === 401) {
      location.href = 'iniciar-sesion.html';
      return;
    }
    lista.innerHTML = '<p class="cart-empty"></p>';
    lista.firstElementChild.textContent = error.message;
  }
}

lista.addEventListener('click', async (evento) => {
  const boton = evento.target.closest('[data-ver]');
  if (!boton) return;
  const tarjeta = boton.closest('.pedido');
  const detalle = tarjeta.querySelector('.pedido-detalle');

  if (!detalle.hidden) {
    detalle.hidden = true;
    boton.textContent = 'Ver detalle';
    return;
  }
  if (!detalle.children.length) {
    try {
      const completo = await api.get(`/pedidos/${tarjeta.dataset.id}`);
      detalle.innerHTML = completo.detalles.map((d) => `
        <li><span>${esc(d.nombre)} · Talla ${esc(d.talla)} × ${d.cantidad}</span><span>${precio(d.subtotal)}</span></li>`).join('')
        + `<li><span>Enviado a ${esc(completo.direccionEnvio)}</span><span>${esc(completo.tarjeta)}</span></li>`;
    } catch (error) {
      toast(error.message, 'error');
      return;
    }
  }
  detalle.hidden = false;
  boton.textContent = 'Ocultar detalle';
});

montarLayout('pedidos');
if (exigirSesion()) cargar();
