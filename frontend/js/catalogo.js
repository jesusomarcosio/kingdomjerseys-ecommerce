import { esc } from './ui.js';

const CATEGORIAS = { clubes: 'Clubes', selecciones: 'Selecciones', studio: 'Kingdom Studio' };

export function tarjetaProducto(producto, favoritos) {
  const activo = favoritos.has(producto.slug);
  const enlace = `producto.html?slug=${encodeURIComponent(producto.slug)}`;
  const categoria = CATEGORIAS[producto.categoria] ?? 'Camisetas';
  return `
    <article class="card">
      <div class="card-photo">
        <a href="${enlace}"><img src="imgs/${esc(producto.imagen)}" alt="${esc(producto.nombre)}"></a>
        ${producto.etiqueta ? `<span class="badge">${esc(producto.etiqueta)}</span>` : ''}
        <button class="wish${activo ? ' activo' : ''}" type="button" data-slug="${esc(producto.slug)}" aria-label="Guardar producto" aria-pressed="${activo}">
          <img class="ico" src="imgs/iconos/heart-ink.svg" alt="">
        </button>
      </div>
      <h3><a href="${enlace}">${esc(producto.nombre)}</a></h3>
      <p class="desc">${esc(categoria)} · Adulto · S–XXL</p>
      <p class="price">$${esc(producto.precio)}</p>
    </article>`;
}
