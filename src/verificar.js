const ventas = require("./datos.js");
const {
  totalVendido,
  unidadesVendidas,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  ticketPromedio,
  ventasDelDia,
  clientesRecurrentes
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

function mostrarResultado(nombre, coincide) {
  const estado = coincide ? "OK" : "DIFERENTE";
  console.log(`${nombre}: ${estado}`);

  if (!coincide) {
    process.exitCode = 1;
  }
}

for (const [indicador, resultadoCiclo, resultadoMetodos] of comparaciones) {
  mostrarResultado(indicador, resultadoCiclo === resultadoMetodos);
}

const ventasBogota = [
  { ciudad: "Bogotá", cantidad: 1, precio: 1000 },
  { ciudad: "Bogotá ", cantidad: 2, precio: 500 }
];
const totalesBogota = totalPorCiudad(ventasBogota);
mostrarResultado(
  "Error Bogotá duplicada",
  Object.keys(totalesBogota).length === 1 && totalesBogota["bogotá"] === 2000
);

const ventasDiaVacio = ventasDelDia(ventas, "2026-09-07");
const promedioDiaVacio = ticketPromedio(ventasDiaVacio);
mostrarResultado(
  "Error ticket NaN sin ventas",
  ventasDiaVacio.length === 0 &&
    promedioDiaVacio === 0 &&
    !Number.isNaN(promedioDiaVacio)
);

mostrarResultado(
  "Clientes recurrentes del Día 1",
  JSON.stringify(clientesRecurrentes(ventas)) === JSON.stringify(["C01", "C02", "C03"])
);
