(function () {
  "use strict";

  // Atajos de teclado: P abre el Parchís y N abre las Notas
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var key = e.key.toLowerCase();
    if (key === "p") document.getElementById("btnParchis").click();
    else if (key === "n") document.getElementById("btnNotas").click();
  });
})();
