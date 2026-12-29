// Vigia da abertura: se o jogo não abrir, diz o que houve em vez de ficar nas bolinhas. Script simples, para rodar até onde o resto não roda.
(function () {
  var erro = "";
  function mostra() {
    var c = document.getElementById("carrega"); if (!c || c.className) return; c.className = "parou";
    c.innerHTML = '<div><p>O jogo não abriu.</p><p class="porque"></p><button type="button">Tentar de novo</button></div>';
    c.querySelector(".porque").textContent = erro || "A internet pode estar lenta."; c.querySelector("button").onclick = function () { location.reload(); };
  }
  window.addEventListener("error", function (e) { if (e.target && e.target.tagName === "SCRIPT") { if (e.target.src.indexOf("/jogo.js") < 0) return; erro = "Não consegui baixar o jogo."; } else if (e.message) erro = e.message; else return; setTimeout(mostra, 300); }, true);
  window.addEventListener("unhandledrejection", function (e) { erro = String((e.reason && e.reason.message) || e.reason); setTimeout(mostra, 300); });
  setTimeout(mostra, 40000);
})();
