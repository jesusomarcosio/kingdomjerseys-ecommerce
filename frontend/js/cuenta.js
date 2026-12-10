import { montarLayout } from './layout.js';
import { api } from './api.js';
import { exigirSesion, cerrarSesion } from './sesion.js';
import { mostrarErrores, ocultarErrores, toast } from './ui.js';

const formulario = document.getElementById('formulario');
const errores = document.getElementById('errores');

function pintar(cliente) {
  document.getElementById('saludo').textContent = `Hola, ${cliente.nombre.split(' ')[0]}.`;
  document.getElementById('nombre').textContent = cliente.nombre;
  document.getElementById('correo').textContent = cliente.correo;
  formulario.direccion.value = cliente.direccion ?? '';
  formulario.ciudad.value = cliente.ciudad ?? '';
  formulario.codigoPostal.value = cliente.codigoPostal ?? '';
  if (cliente.estado && ![...formulario.estado.options].some((o) => o.value === cliente.estado)) {
    formulario.estado.add(new Option(cliente.estado, cliente.estado));
  }
  formulario.estado.value = cliente.estado ?? '';
  formulario.pais.value = cliente.pais || 'México';
}

async function cargar() {
  try {
    pintar(await api.get('/clientes/me'));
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
  try {
    const cliente = await api.put('/clientes/me/direccion', {
      direccion: formulario.direccion.value.trim(),
      ciudad: formulario.ciudad.value.trim(),
      codigoPostal: formulario.codigoPostal.value.trim(),
      estado: formulario.estado.value,
      pais: formulario.pais.value
    });
    pintar(cliente);
    toast('Dirección guardada');
  } catch (error) {
    mostrarErrores(errores, error);
  }
});

document.getElementById('salir').addEventListener('click', () => {
  cerrarSesion();
  location.href = 'index.html';
});

montarLayout('');
if (exigirSesion()) cargar();
