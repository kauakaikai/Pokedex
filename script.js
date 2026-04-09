const formulario = document.querySelector("form");
const campoInput = document.getElementById("nome");

const areaResultado = document.getElementById("resultado-pokemon");
const areaErro = document.getElementById("mensagem-erro");

formulario.addEventListener("submit", async (event) => {
  event.preventDefault();

  const pokemonBuscado = campoInput.value.toLowerCase().trim();

  if (pokemonBuscado === "") return;

  areaResultado.style.display = "none";
  areaErro.style.display = "none";

  try {
    const resposta = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonBuscado}`,
    );

    if (!resposta.ok) throw new Error();

    const dados = await resposta.json();

    document.getElementById("pokemon-sprite").src = dados.sprites.front_default;
    document.getElementById("pokemon-nome").innerText =
      dados.name.toUpperCase();

    const tiposContainer = document.getElementById("pokemon-tipos");
    tiposContainer.innerHTML = "";
    dados.types.forEach((t) => {
      const span = document.createElement("span");
      span.innerText = t.type.name + " ";
      tiposContainer.appendChild(span);
    });

    areaResultado.style.display = "block";
  } catch (erro) {
    areaErro.style.display = "block";
  }
});
