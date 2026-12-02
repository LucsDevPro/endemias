// Seção "Sistemas" da tela inicial: começa escondida; clique (ou Enter/Espaço)
// no título para mostrar/esconder. A escolha fica lembrada neste navegador.
(function () {
  var sec = document.getElementById("secSistemas");
  var btn = document.getElementById("secSistemasBtn");
  if (!sec || !btn) return;
  var n = sec.querySelectorAll("#gridSistemas .card").length;
  btn.setAttribute("data-hint", n + " acessos");
  var KEY = "painelEndemiasSistemasAberto";

  function aplicar(aberto) {
    sec.classList.toggle("is-recolhido", !aberto);
    btn.setAttribute("aria-expanded", aberto ? "true" : "false");
    // avisa o ajuste de tela (fit-screen) que a altura mudou
    setTimeout(function () { window.dispatchEvent(new Event("resize")); }, 30);
  }
  var salvo = null;
  try { salvo = localStorage.getItem(KEY); } catch (e) { /* ignora */ }
  aplicar(salvo === "1");

  function alternar() {
    var abrir = sec.classList.contains("is-recolhido");
    aplicar(abrir);
    try { localStorage.setItem(KEY, abrir ? "1" : "0"); } catch (e) { /* ignora */ }
  }
  btn.addEventListener("click", alternar);
  btn.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); alternar(); }
  });
})();
