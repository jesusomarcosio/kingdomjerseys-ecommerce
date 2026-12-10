(function () {
  var lista = document.getElementById('lista-productos');
  var orden = document.getElementById('orden');
  var tarjetas = Array.prototype.slice.call(lista.querySelectorAll('.card'));
  var original = tarjetas.slice();

  function precio(tarjeta) {
    return parseInt(tarjeta.querySelector('.price').textContent.replace(/[^0-9]/g, ''), 10);
  }

  orden.addEventListener('change', function () {
    var copia = original.slice();
    if (orden.value === 'menor') copia.sort(function (a, b) { return precio(a) - precio(b); });
    if (orden.value === 'mayor') copia.sort(function (a, b) { return precio(b) - precio(a); });
    var vacio = lista.querySelector('.sin-resultados');
    copia.forEach(function (tarjeta) { lista.insertBefore(tarjeta, vacio); });
  });

  var clave = 'kj_favoritos';
  function leer() {
    try { return JSON.parse(localStorage.getItem(clave)) || []; } catch (e) { return []; }
  }
  function slug(tarjeta) {
    return tarjeta.querySelector('a').getAttribute('href').split('/').pop();
  }
  var guardados = leer();
  tarjetas.forEach(function (tarjeta) {
    var boton = tarjeta.querySelector('.wish');
    if (!boton) return;
    boton.classList.toggle('activo', guardados.indexOf(slug(tarjeta)) !== -1);
    boton.addEventListener('click', function () {
      var actuales = leer();
      var id = slug(tarjeta);
      var posicion = actuales.indexOf(id);
      if (posicion === -1) actuales.push(id); else actuales.splice(posicion, 1);
      try { localStorage.setItem(clave, JSON.stringify(actuales)); } catch (e) {}
      boton.classList.toggle('activo', posicion === -1);
    });
  });
})();
