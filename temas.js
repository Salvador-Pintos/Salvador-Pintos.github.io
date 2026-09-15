/* =========================================================
   temas.js
   Amplía cualquier gráfico de .figure-frame al tocarlo/cliquearlo.
   Sin dependencias externas.
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {
  var imgs = document.querySelectorAll('.figure-frame img');
  imgs.forEach(function (img) {
    img.classList.add('zoomable');
    img.addEventListener('click', function () {
      var overlay = document.createElement('div');
      overlay.className = 'zoom-overlay';

      var big = document.createElement('img');
      big.src = img.src;
      big.alt = img.alt;

      overlay.appendChild(big);
      overlay.addEventListener('click', function () {
        overlay.remove();
      });
      document.body.appendChild(overlay);
    });
  });
});
