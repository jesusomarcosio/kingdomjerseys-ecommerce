const CLAVE = 'kj_sesion';
const DESTINO = 'kj_destino';

export function guardarSesion(respuesta) {
  const sesion = {
    token: respuesta.token,
    expira: Date.now() + respuesta.expiraEnSegundos * 1000,
    cliente: respuesta.cliente
  };
  localStorage.setItem(CLAVE, JSON.stringify(sesion));
}

export function obtenerSesion() {
  try {
    const sesion = JSON.parse(localStorage.getItem(CLAVE));
    if (!sesion) return null;
    if (Date.now() >= sesion.expira) {
      localStorage.removeItem(CLAVE);
      return null;
    }
    return sesion;
  } catch {
    return null;
  }
}

export function cerrarSesion() {
  localStorage.removeItem(CLAVE);
}

export function paginaActual() {
  return location.pathname.split('/').pop() + location.search;
}

export function recordarDestino() {
  sessionStorage.setItem(DESTINO, paginaActual());
}

export function tomarDestino() {
  const destino = sessionStorage.getItem(DESTINO);
  sessionStorage.removeItem(DESTINO);
  return destino || 'index.html';
}

export function exigirSesion() {
  const sesion = obtenerSesion();
  if (!sesion) {
    recordarDestino();
    location.href = 'iniciar-sesion.html';
    return null;
  }
  return sesion;
}
