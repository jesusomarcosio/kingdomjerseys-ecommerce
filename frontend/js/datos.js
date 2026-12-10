import { montarLayout } from './layout.js';
import { api } from './api.js';
import { exigirSesion } from './sesion.js';
import { guardarEnvio, leerEnvio, resumenCarrito } from './resumen.js';
import { mostrarErrores, ocultarErrores } from './ui.js';

const formulario = document.getElementById('formulario');
const resumen = document.getElementById('resumen');
const errores = document.getElementById('errores');

function asegurarOpcion(select, valor) {
  if (valor && ![...select.options].some((o) => o.value === valor)) {
    select.add(new Option(valor, valor));
  }
  select.value = valor ?? '';
}

function rellenar(datos) {
  formulario.correo.value = datos.correo ?? '';
  formulario.nombre.value = datos.nombre ?? '';
  formulario.apellido.value = datos.apellido ?? '';
  formulario.direccion.value = datos.direccion ?? '';
  formulario.nota.value = datos.nota ?? '';
  formulario.ciudad.value = datos.ciudad ?? '';
  formulario.codigoPostal.value = datos.codigoPostal ?? '';
  asegurarOpcion(formulario.estado, datos.estado);
  asegurarOpcion(formulario.pais, datos.pais || 'México');
  formulario.guardarDireccion.checked = Boolean(datos.guardarDireccion);
}

function desdePerfil(cliente) {
  const [nombre, ...resto] = cliente.nombre.split(' ');
  return {
    correo: cliente.correo,
    nombre,
    apellido: resto.join(' '),
    direccion: cliente.direccion,
    ciudad: cliente.ciudad,
    codigoPostal: cliente.codigoPostal,
    estado: cliente.estado,
    pais: cliente.pais
  };
}

async function iniciar() {
  try {
    const [carrito, cliente] = await Promise.all([api.get('/carrito'), api.get('/clientes/me')]);
    if (carrito.items.length === 0) {
      location.href = 'carrito.html';
      return;
    }
    resumen.innerHTML = resumenCarrito(carrito);
    rellenar(leerEnvio() ?? desdePerfil(cliente));
  } catch (error) {
    if (error.status === 401) {
      location.href = 'iniciar-sesion.html';
      return;
    }
    mostrarErrores(errores, error);
  }
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  ocultarErrores(errores);
  guardarEnvio({
    correo: formulario.correo.value.trim(),
    nombre: formulario.nombre.value.trim(),
    apellido: formulario.apellido.value.trim(),
    direccion: formulario.direccion.value.trim(),
    nota: formulario.nota.value.trim(),
    ciudad: formulario.ciudad.value.trim(),
    codigoPostal: formulario.codigoPostal.value.trim(),
    estado: formulario.estado.value,
    pais: formulario.pais.value,
    guardarDireccion: formulario.guardarDireccion.checked
  });
  location.href = 'pago.html';
});

montarLayout('carrito');
if (exigirSesion()) iniciar();
