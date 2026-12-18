const { performance } = require("node:perf_hooks");
const { generarVentas } = require("./generador.js");
const {
  clientesRecurrentes,
  clientesRecurrentesSet,
  clientesRecurrentesMap
} = require("./analitica.js");

const tamanos = [1000, 10000, 100000];
const repeticiones = 3;
const versiones = [
  ["Original", clientesRecurrentes, 10000],
  ["Set", clientesRecurrentesSet, Infinity],
  ["Map", clientesRecurrentesMap, Infinity]
];

function medirMediana(funcion, ventas) {
  const tiempos = [];

  for (let repeticion = 0; repeticion < repeticiones; repeticion += 1) {
    const inicio = performance.now();
    funcion(ventas);
    tiempos.push(performance.now() - inicio);
  }

  tiempos.sort((a, b) => a - b);
  return tiempos[Math.floor(tiempos.length / 2)];
}

function formatoTiempo(tiempo) {
  return `${tiempo.toFixed(2).replace(".", ",")} ms`;
}

const filas = tamanos.map((n) => {
  const ventas = generarVentas(n);
  const fila = [n.toLocaleString("es-CO")];

  for (const [nombre, funcion, limite] of versiones) {
    fila.push(n <= limite ? formatoTiempo(medirMediana(funcion, ventas)) : "—");
  }

  return fila;
});

const encabezados = ["Ventas", ...versiones.map(([nombre]) => nombre)];
const anchos = encabezados.map((encabezado, indice) =>
  Math.max(encabezado.length, ...filas.map((fila) => fila[indice].length))
);

console.log(`Mediana de ${repeticiones} ejecuciones; generación fuera del cronómetro.`);
console.log(
  [encabezados, ...filas]
    .map((fila) => fila.map((valor, indice) => valor.padEnd(anchos[indice])).join(" | "))
    .join("\n")
);
