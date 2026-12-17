const ventas = require("./datos.js");
const {
  totalVendido,
  unidadesVendidas,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM
} = require("./analitica.js");

const ciudad = "  MEDELLÍN  ";
const comparaciones = [
  ["totalVendido", totalVendido(ventas), totalVendidoM(ventas)],
  ["unidadesVendidas", unidadesVendidas(ventas), unidadesVendidasM(ventas)],
  [
    "ventasPorCiudad",
    ventasPorCiudad(ventas, ciudad),
    ventasPorCiudadM(ventas, ciudad)
  ]
];

for (const [indicador, resultadoCiclo, resultadoMetodos] of comparaciones) {
  const estado = resultadoCiclo === resultadoMetodos ? "OK" : "DIFERENTE";
  console.log(`${indicador}: ${estado}`);
}
