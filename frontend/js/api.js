import { API_URL } from './config.js';
import { obtenerSesion, cerrarSesion } from './sesion.js';

export class ApiError extends Error {
  constructor(status, mensaje, detalles = []) {
    super(mensaje);
    this.status = status;
    this.detalles = detalles;
  }
}

async function peticion(metodo, ruta, cuerpo, conToken = true) {
  const headers = { Accept: 'application/json' };
  const sesion = conToken ? obtenerSesion() : null;
  if (sesion) headers.Authorization = `Bearer ${sesion.token}`;

  const opciones = { method: metodo, headers };
  if (cuerpo !== undefined) {
    headers['Content-Type'] = 'application/json';
    opciones.body = JSON.stringify(cuerpo);
  }

  let respuesta;
  try {
    respuesta = await fetch(API_URL + ruta, opciones);
  } catch {
    throw new ApiError(0, 'No se pudo conectar con el servidor. Verifica que el backend esté encendido.');
  }

  if (respuesta.status === 204) return null;

  const datos = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    if (respuesta.status === 401 && sesion) cerrarSesion();
    throw new ApiError(respuesta.status, datos?.mensaje ?? 'Ocurrió un error inesperado.', datos?.detalles ?? []);
  }
  return datos;
}

export const api = {
  get: (ruta) => peticion('GET', ruta),
  post: (ruta, cuerpo, conToken = true) => peticion('POST', ruta, cuerpo, conToken),
  put: (ruta, cuerpo) => peticion('PUT', ruta, cuerpo),
  patch: (ruta, cuerpo) => peticion('PATCH', ruta, cuerpo),
  delete: (ruta) => peticion('DELETE', ruta)
};
