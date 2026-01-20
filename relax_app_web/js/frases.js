document.addEventListener("DOMContentLoaded", () => {

  const frases = [
    { texto: "A paz vem de dentro. Não a procure fora.", autor: "Buda" },
    { texto: "Respira fundo. Este momento é teu.", autor: "Desconhecido" },
    { texto: "A calma começa com uma boa respiração.", autor: "Provérbio" }
  ];

  let i = 0;

  const botao = document.getElementById("next");
  const texto = document.getElementById("quote");
  const autor = document.getElementById("author");

  botao.addEventListener("click", () => {
    texto.innerText = `"${frases[i].texto}"`;
    autor.innerText = `— ${frases[i].autor}`;
    i = (i + 1) % frases.length;
  });

});
