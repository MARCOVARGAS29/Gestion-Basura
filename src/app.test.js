import { procesarTexto } from "./app.js";

function test(nombre, callback) {
  try {
    callback();
    console.log("✅", nombre);
  } catch (error) {
    console.error("❌", nombre);
    console.error(error.message);
  }
}

test("procesarTexto convierte a mayúsculas", () => {
  const resultado = procesarTexto("hola mundo");
  const esperado = "HOLA MUNDO";

  if (resultado !== esperado) {
    throw new Error(`Esperado: ${esperado}, recibido: ${resultado}`);
  }
});