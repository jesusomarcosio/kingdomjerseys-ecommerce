import { montarLayout } from './layout.js';
import { api } from './api.js';
import { params } from './ui.js';
import { leerFavoritos, activarFavoritos } from './favoritos.js';
import { tarjetaProducto } from './catalogo.js';

const lista = document.getElementById('productos');
const cuenta = document.getElementById('cuenta');
const orden = document.getElementById('orden');
const tabs = document.getElementById('tabs');
const titulo = document.getElementById('titulo');
const eyebrow = document.getElementById('eyebrow');
const miga = document.getElementById('miga');

const CATEGORIAS_VALIDAS = ['clubes', 'selecciones', 'studio'];
const estado = { categoria: 'todas', buscar: '' };

const POR_PAGINA = 8;
const mas = document.getElementById('mas');
let productos = [];
let visibles = POR_PAGINA;

function leerUrl() {
  const consulta = params();
  const categoria = consulta.get('categoria') ?? 'todas';
  estado.categoria = CATEGORIAS_VALIDAS.includes(categoria) ? categoria : 'todas';
  estado.buscar = (consulta.get('buscar') ?? '').trim();
}

function escribirUrl() {
  const consulta = new URLSearchParams();
  if (estado.categoria !== 'todas') consulta.set('categoria', estado.categoria);
  if (estado.buscar) consulta.set('buscar', estado.buscar);
  const texto = consulta.toString();
  history.pushState(null, '', texto ? `?${texto}` : location.pathname);
}

function marcarEncabezado() {
  for (const enlace of tabs.querySelectorAll('a')) {
    enlace.classList.toggle('active', enlace.dataset.categoria === estado.categoria);
  }
  if (estado.buscar) {
    eyebrow.textContent = 'BÚSQUEDA';
    titulo.textContent = `Resultados para “${estado.buscar}”.`;
    miga.textContent = 'Resultados';
  } else {
    eyebrow.textContent = 'RECIÉN LLEGADAS';
    titulo.textContent = 'Novedades.';
    miga.textContent = 'Novedades';
  }
}

function pintar() {

  const copia = [...productos].sort((a, b) => Number(b.novedad) - Number(a.novedad));

  if (orden.value === 'menor') copia.sort((a, b) => a.precio - b.precio);
  if (orden.value === 'mayor') copia.sort((a, b) => b.precio - a.precio);

  const favoritos = leerFavoritos();
  if (copia.length === 0) {
    lista.innerHTML = '<p class="sin-resultados">No encontramos camisetas con ese filtro. Prueba con otra categoría o busca por el nombre de tu equipo.</p>';
  } else {

    lista.innerHTML = copia.slice(0, visibles).map((p) => tarjetaProducto(p, favoritos)).join('');
  }
  mas.hidden = copia.length <= visibles;
  cuenta.textContent = `${Math.min(visibles, copia.length)} de ${copia.length} ${copia.length === 1 ? 'producto' : 'productos'}`;

}

async function cargar() {
  marcarEncabezado();
  const consulta = new URLSearchParams({ categoria: estado.categoria });
  if (estado.buscar) consulta.set('buscar', estado.buscar);


  visibles = POR_PAGINA;
  mas.hidden = true;
  lista.innerHTML = '<p class="sin-resultados">Cargando productos...</p>';
  try {
    productos = await api.get(`/productos?${consulta}`);
    pintar();
  } catch (error) {
    lista.innerHTML = '<p class="sin-resultados"></p>';
    lista.firstElementChild.textContent = error.message;
    cuenta.textContent = '';
  }
}

tabs.addEventListener('click', (evento) => {
  const enlace = evento.target.closest('a[data-categoria]');
  if (!enlace) return;
  evento.preventDefault();
  estado.categoria = enlace.dataset.categoria;
  escribirUrl();
  cargar();
});


orden.addEventListener('change', () => {
  visibles = POR_PAGINA;
  pintar();
});

document.getElementById('cargar-mas').addEventListener('click', () => {
  visibles += POR_PAGINA;
  pintar();
});

window.addEventListener('popstate', () => {
  leerUrl();
  cargar();
});

montarLayout('novedades');
activarFavoritos();
leerUrl();
cargar();
