const formato = new Intl.NumberFormat('es-MX');

export const precio = (numero) => '$ ' + formato.format(numero);

export function esc(texto) {
  const mapa = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(texto ?? '').replace(/[&<>"']/g, (c) => mapa[c]);
}

export function params() {
  return new URLSearchParams(location.search);
}

export function fechaCorta(iso) {
  return new Date(iso).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function toast(mensaje, tipo = 'ok') {
  let caja = document.querySelector('.toasts');
  if (!caja) {
    caja = document.createElement('div');
    caja.className = 'toasts';
    caja.setAttribute('role', 'status');
    document.body.append(caja);
  }
  const aviso = document.createElement('div');
  aviso.className = `toast toast-${tipo}`;
  aviso.textContent = mensaje;
  caja.append(aviso);
  setTimeout(() => aviso.remove(), 3500);
}

export function mostrarErrores(contenedor, error) {
  contenedor.replaceChildren();
  const titulo = document.createElement('p');
  titulo.textContent = error.message;
  contenedor.append(titulo);
  if (error.detalles?.length) {
    const lista = document.createElement('ul');
    for (const detalle of error.detalles) {
      const item = document.createElement('li');
      item.textContent = detalle;
      lista.append(item);
    }
    contenedor.append(lista);
  }
  contenedor.hidden = false;
}

export function ocultarErrores(contenedor) {
  contenedor.hidden = true;
  contenedor.replaceChildren();
}
