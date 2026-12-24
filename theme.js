/* Modo claro/escuro: a escolha guardada ou, sem ela, a do sistema. Corre antes de a página aparecer. */
(function () {
  var raiz = document.documentElement, tema;
  try { tema = localStorage.getItem('flow.library.tema'); } catch (e) {}
  raiz.dataset.theme = tema || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.addEventListener('DOMContentLoaded', function () {
    var botao = document.getElementById('tema');
    function rotulo() { botao.setAttribute('aria-label', raiz.dataset.theme === 'dark' ? 'Mudar para o modo claro' : 'Mudar para o modo escuro'); }
    rotulo();
    botao.onclick = function () {
      raiz.dataset.theme = raiz.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('flow.library.tema', raiz.dataset.theme); } catch (e) {}
      rotulo();
    };
  });
})();
