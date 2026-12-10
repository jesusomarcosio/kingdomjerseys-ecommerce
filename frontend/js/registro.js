import { montarLayout } from './layout.js';
import { api } from './api.js';
import { mostrarErrores, ocultarErrores } from './ui.js';

const formulario = document.getElementById('formulario');
const errores = document.getElementById('errores');
const boton = document.getElementById('enviar');

montarLayout();

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  ocultarErrores(errores);
  boton.disabled = true;
  try {
    await api.post('/clientes', {
      nombre: formulario.nombre.value.trim(),
      correo: formulario.correo.value.trim(),
      contrasenia: formulario.contrasenia.value,
      aceptaTerminos: formulario.terminos.checked
    }, false);
    location.href = 'iniciar-sesion.html?registrado=1';
  } catch (error) {
    mostrarErrores(errores, error);
    boton.disabled = false;
  }
});
