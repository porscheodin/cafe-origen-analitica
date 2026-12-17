const { generarVentas } = require("./generador.js");
const {
  totalVendidoInstrumentado,
  ventaMayorInstrumentada,
  totalPorCiudadInstrumentado,
  primeraVentaInstrumentada
} = require("./analitica.js");

const tamanos = [100, 1000, 10000, 100000];

function medir(ventas, funcion) {
  const contador = { visitas: 0, comparaciones: 0 };
  funcion(ventas, contador);
  return contador;
}

function operaciones(contador) {
  return contador.visitas + contador.comparaciones;
}

function celda(contador) {
  return `${operaciones(contador).toLocaleString("es-CO")} (${contador.visitas.toLocaleString("es-CO")}/${contador.comparaciones.toLocaleString("es-CO")})`;
}

const filas = tamanos.map((n) => {
  const ventas = generarVentas(n);
  const totalVendido = medir(ventas, totalVendidoInstrumentado);
  const ventaMayor = medir(ventas, ventaMayorInstrumentada);
  const totalPorCiudad = medir(ventas, totalPorCiudadInstrumentado);
  const primeraVenta = medir(ventas, primeraVentaInstrumentada);

  return [
    n.toLocaleString("es-CO"),
    celda(totalVendido),
    celda(ventaMayor),
    celda(totalPorCiudad),
    celda(primeraVenta)
  ];
});

const encabezados = [
  "n",
  "totalVendido ops (v/c)",
  "ventaMayor ops (v/c)",
  "totalPorCiudad ops (v/c)",
  "primeraVenta ops (v/c)"
];
const anchos = encabezados.map((encabezado, indice) =>
  Math.max(encabezado.length, ...filas.map((fila) => fila[indice].length))
);

console.log("Operaciones = visitas + comparaciones; cada celda muestra total (visitas/comparaciones).");
console.log(
  [encabezados, ...filas]
    .map((fila) => fila.map((valor, indice) => valor.padEnd(anchos[indice])).join(" | "))
    .join("\n")
);
