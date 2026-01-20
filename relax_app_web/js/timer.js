document.addEventListener("DOMContentLoaded", () => {

  let tempo = 300;
  let intervalo = null;

  const display = document.getElementById("display");
  const start = document.getElementById("start");

  // Sons
  const startSound = new Audio('../assets/sounds/click.mp3');
  const endSound = new Audio('../assets/sounds/alerta.mp3');

  function atualizar() {
    const m = String(Math.floor(tempo / 60)).padStart(2, "0");
    const s = String(tempo % 60).padStart(2, "0");
    display.innerText = `${m}:${s}`;
  }

  atualizar();

  document.querySelectorAll(".time-buttons button").forEach(btn => {
    btn.addEventListener("click", () => {
      tempo = btn.dataset.time * 60;
      atualizar();
    });
  });

  start.addEventListener("click", () => {
    startSound.currentTime = 0;
    startSound.play();

    clearInterval(intervalo);
    intervalo = setInterval(() => {
      if (tempo <= 0) {
        clearInterval(intervalo);
        endSound.play();
        alert("Sessão concluída ✨");
        return;
      }
      tempo--;
      atualizar();
    }, 1000);
  });

});
