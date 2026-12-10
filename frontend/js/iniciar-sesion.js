import { montarLayout } from './layout.js';
import { api } from './api.js';
import { guardarSesion, tomarDestino } from './sesion.js';
import { mostrarErrores, ocultarErrores, params } from './ui.js';

const formulario = document.getElementById('formulario');
const errores = document.getElementById('errores');
const boton = document.getElementById('enviar');

montarLayout();

if (params().get('registrado')) {
  document.getElementById('aviso').hidden = false;
}

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  ocultarErrores(errores);
  boton.disabled = true;
  try {
    const respuesta = await api.post('/auth/login', {
      correo: formulario.correo.value.trim(),
      contrasenia: formulario.contrasenia.value
    }, false);
    guardarSesion(respuesta);
    location.href = tomarDestino();
  } catch (error) {
    mostrarErrores(errores, error);
    boton.disabled = false;
  }
});
