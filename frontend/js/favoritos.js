import { toast } from './ui.js';

const CLAVE = 'kj_favoritos';

export function leerFavoritos() {
  try {
    return new Set(JSON.parse(localStorage.getItem(CLAVE)) ?? []);
  } catch {
    return new Set();
  }
}

function alternarFavorito(slug) {
  const favoritos = leerFavoritos();
  const activo = !favoritos.has(slug);
  if (activo) favoritos.add(slug);
  else favoritos.delete(slug);
  try {
    localStorage.setItem(CLAVE, JSON.stringify([...favoritos]));
  } catch {
    return false;
  }
  return activo;
}

export function activarFavoritos() {
  document.addEventListener('click', (evento) => {
    const boton = evento.target.closest('.wish');
    if (!boton || !boton.dataset.slug) return;
    const activo = alternarFavorito(boton.dataset.slug);
    boton.classList.toggle('activo', activo);
    boton.setAttribute('aria-pressed', String(activo));
    toast(activo ? 'Guardada en favoritos' : 'Quitada de favoritos');
  });
}
