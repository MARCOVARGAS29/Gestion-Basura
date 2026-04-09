import { procesarTexto } from "./app.js";

const form = document.querySelector("#form");
const input = document.querySelector("#input-texto");
const resultado = document.querySelector("#resultado");

resultado.innerText = "Hola mundo";

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const texto = input.value;
  const salida = procesarTexto(texto);

  resultado.innerText = salida;
});