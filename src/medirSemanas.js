const { performance } = require("node:perf_hooks");
const { generarDias } = require("./generador.js");
const { mejorSemanaBruta, mejorSemana } = require("./analitica.js");

const cantidadDias = 100000;
const tamanoVentana = 7;
const repeticiones = 3;
const dias = generarDias(cantidadDias);

function medirMediana(funcion) {
  const tiempos = [];

  for (let repeticion = 0; repeticion < repeticiones; repeticion += 1) {
    const inicio = performance.now();
    funcion(dias, tamanoVentana);
    tiempos.push(performance.now() - inicio);
  }

  tiempos.sort((a, b) => a - b);
  return tiempos[Math.floor(tiempos.length / 2)];
}

const resultadoBruto = mejorSemanaBruta(dias, tamanoVentana);
const resultadoDeslizante = mejorSemana(dias, tamanoVentana);

if (JSON.stringify(resultadoBruto) !== JSON.stringify(resultadoDeslizante)) {
  throw new Error("Las versiones de mejorSemana no coinciden");
}

const muestraCalentamiento = dias.slice(0, 100);
mejorSemanaBruta(muestraCalentamiento, tamanoVentana);
mejorSemana(muestraCalentamiento, tamanoVentana);

const tiempoBruto = medirMediana(mejorSemanaBruta);
const tiempoDeslizante = medirMediana(mejorSemana);

console.log(`Mediana de ${repeticiones} ejecuciones; generación fuera del cronómetro.`);
console.log(
  `Días: ${cantidadDias.toLocaleString("es-CO")}; k: ${tamanoVentana}; ` +
    `resultados coinciden: Sí`
);
console.log(
  `Fuerza bruta: ${tiempoBruto.toFixed(2).replace(".", ",")} ms; ` +
    `ventana deslizante: ${tiempoDeslizante.toFixed(2).replace(".", ",")} ms`
);
