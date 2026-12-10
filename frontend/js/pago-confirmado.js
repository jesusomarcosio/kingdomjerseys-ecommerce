import { montarLayout, actualizarContador } from './layout.js';
import { api } from './api.js';
import { exigirSesion } from './sesion.js';
import { esc, fechaCorta, params, precio } from './ui.js';

const numero = document.getElementById('numero');
const resumen = document.getElementById('resumen');

function pintar(pedido) {
  numero.textContent = `ORDEN #${pedido.id}`;
  const lineas = pedido.detalles.map((d) => `
    <div><dt>${esc(d.nombre)} · Talla ${esc(d.talla)} × ${d.cantidad}</dt><dd>${precio(d.subtotal)}</dd></div>`).join('');
  resumen.innerHTML = `
    <dl class="sum-lines">
      ${lineas}
      <div><dt>Envío</dt><dd>Envío gratis</dd></div>
      <div><dt>Fecha</dt><dd>${fechaCorta(pedido.fecha)}</dd></div>
      <div><dt>Estado</dt><dd>${esc(pedido.estado)}</dd></div>
      <div><dt>Enviar a</dt><dd>${esc(pedido.direccionEnvio)}</dd></div>
      <div><dt>Tarjeta</dt><dd>${esc(pedido.tarjeta)}</dd></div>
    </dl>
    <dl class="sum-total">
      <div><dt>Total</dt><dd>${precio(pedido.total)}</dd></div>
    </dl>`;
}

async function cargar() {
  const id = params().get('id');
  if (!id) {
    numero.textContent = 'ORDEN NO ENCONTRADA';
    return;
  }
  try {
    pintar(await api.get(`/pedidos/${encodeURIComponent(id)}`));
    actualizarContador();
  } catch (error) {
    numero.textContent = error.status === 404 ? 'ORDEN NO ENCONTRADA' : error.message;
  }
}

document.getElementById('imprimir').addEventListener('click', (evento) => {
  evento.preventDefault();
  window.print();
});

montarLayout('carrito');
if (exigirSesion()) cargar();
