document.addEventListener("DOMContentLoaded", () => {

  const buttons = document.querySelectorAll(".sound");
  const audios = {
    mar: document.getElementById("mar"),
    chuva: document.getElementById("chuva"),
    vento: document.getElementById("vento"),
    musica: document.getElementById("musica")
  };

  buttons.forEach(button => {
    button.addEventListener("click", () => {

      const soundId = button.dataset.sound;
      const audio = audios[soundId];

      // Se já estiver a tocar, pausa
      if (!audio.paused) {
        audio.pause();
        button.classList.remove("active");
      } else {
        // pausa todos os outros sons
        Object.keys(audios).forEach(key => {
          audios[key].pause();
          audios[key].currentTime = 0;
          document.querySelector(`[data-sound="${key}"]`).classList.remove("active");
        });
        // toca o selecionado
        audio.currentTime = 0;
        audio.play();
        button.classList.add("active");
      }

    });
  });

});
