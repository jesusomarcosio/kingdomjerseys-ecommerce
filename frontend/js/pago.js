import { montarLayout } from './layout.js';
import { api } from './api.js';
import { exigirSesion } from './sesion.js';
import { borrarEnvio, leerEnvio, resumenCarrito } from './resumen.js';
import { esc, mostrarErrores, ocultarErrores } from './ui.js';

const formulario = document.getElementById('formulario');
const resumen = document.getElementById('resumen');
const revision = document.getElementById('revision');
const errores = document.getElementById('errores');
const boton = document.getElementById('pagar');

function soloDigitos(campo, maximo) {
  campo.addEventListener('input', () => {
    campo.value = campo.value.replace(/\D/g, '').slice(0, maximo);
  });
}

soloDigitos(formulario.tarjeta, 16);
soloDigitos(formulario.cvv, 4);

formulario.vence.addEventListener('input', () => {
  const digitos = formulario.vence.value.replace(/\D/g, '').slice(0, 4);
  formulario.vence.value = digitos.length > 2 ? `${digitos.slice(0, 2)}/${digitos.slice(2)}` : digitos;
});

async function iniciar(envio) {
  try {
    const carrito = await api.get('/carrito');
    if (carrito.items.length === 0) {
      location.href = 'carrito.html';
      return;
    }
    resumen.innerHTML = resumenCarrito(carrito);
    revision.innerHTML = `
      <div>
        <span class="k">Contacto</span>
        <span class="v">${esc(envio.correo)}</span>
        <a href="datos.html">Editar</a>
      </div>
      <div>
        <span class="k">Enviar a</span>
        <span class="v">${esc(`${envio.direccion}, ${envio.ciudad}, ${envio.estado}, ${envio.pais}`)}</span>
        <a href="datos.html">Editar</a>
      </div>`;
  } catch (error) {
    if (error.status === 401) {
      location.href = 'iniciar-sesion.html';
      return;
    }
    mostrarErrores(errores, error);
  }
}

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  ocultarErrores(errores);
  const envio = leerEnvio();
  if (!envio) {
    location.href = 'datos.html';
    return;
  }
  const pago = {
    tarjeta: formulario.tarjeta.value.trim(),
    titular: formulario.titular.value.trim(),
    vence: formulario.vence.value.trim(),
    cvv: formulario.cvv.value.trim()
  };
  boton.disabled = true;
  boton.textContent = 'Procesando...';
  try {
    const pedido = await api.post('/pedidos', { envio, pago });
    borrarEnvio();
    location.href = `pago-confirmado.html?id=${pedido.id}`;
  } catch (error) {
    mostrarErrores(errores, error);
    boton.disabled = false;
    boton.textContent = 'Pagar ahora';
  }
});

montarLayout('carrito');
if (exigirSesion()) {
  const envio = leerEnvio();
  if (envio) iniciar(envio);
  else location.href = 'datos.html';
}
