import { montarLayout } from './layout.js';
import { api } from './api.js';
import { leerFavoritos, activarFavoritos } from './favoritos.js';
import { tarjetaProducto } from './catalogo.js';

const DESTACADAS = ['madrid-local', 'barcelona-local', 'argentina', 'brasil'];
const NOVEDADES = ['cancha-verde', 'cancha-hueso'];

function pintar(contenedor, slugs, productos, favoritos) {
  const elegidos = slugs.map((slug) => productos.find((p) => p.slug === slug)).filter(Boolean);
  contenedor.innerHTML = elegidos.map((p) => tarjetaProducto(p, favoritos)).join('');
}

async function iniciar() {
  montarLayout();
  activarFavoritos();
  try {
    const productos = await api.get('/productos');
    const favoritos = leerFavoritos();
    pintar(document.getElementById('destacadas'), DESTACADAS, productos, favoritos);
    pintar(document.getElementById('novedades-home'), NOVEDADES, productos, favoritos);
  } catch (error) {
    document.getElementById('destacadas').innerHTML = `<p class="sin-resultados"></p>`;
    document.querySelector('#destacadas .sin-resultados').textContent = error.message;
  }
}

iniciar();
