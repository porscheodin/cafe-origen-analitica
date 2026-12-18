const ventas = require("./datos.js");
const { generarVentas } = require("./generador.js");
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
  clientesRecurrentes,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,
  totalCiudadCadena,
  totalCiudadUnaPasada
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

function ordenarClientes(clientes) {
  return [...clientes].sort();
}

function coincidenClientesRecurrentes(ventas) {
  const original = ordenarClientes(clientesRecurrentes(ventas));
  const conSet = ordenarClientes(clientesRecurrentesSet(ventas));
  const conMap = ordenarClientes(clientesRecurrentesMap(ventas));

  return (
    JSON.stringify(original) === JSON.stringify(conSet) &&
    JSON.stringify(original) === JSON.stringify(conMap)
  );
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
  coincidenClientesRecurrentes(ventas) &&
    JSON.stringify(ordenarClientes(clientesRecurrentes(ventas))) ===
      JSON.stringify(["C01", "C02", "C03"])
);

mostrarResultado(
  "Clientes recurrentes con ventas generadas (5.000)",
  coincidenClientesRecurrentes(generarVentas(5000))
);

mostrarResultado(
  "Clientes recurrentes con arreglo vacío",
  coincidenClientesRecurrentes([])
);

mostrarResultado(
  "Clientes recurrentes con una sola compra",
  coincidenClientesRecurrentes([{ cliente: "C01" }])
);

const comprasEjemplo = comprasPorCliente([
  { cliente: "C01" },
  { cliente: "C02" },
  { cliente: "C01" },
  { cliente: "C01" }
]);
mostrarResultado(
  "Conteo de compras por cliente",
  comprasEjemplo.get("C01") === 3 &&
    comprasEjemplo.get("C02") === 1 &&
    comprasEjemplo.size === 2
);

mostrarResultado(
  "Versiones de ciudad con el Día 1",
  totalCiudadCadena(ventas, ciudad) === 356000 &&
    totalCiudadUnaPasada(ventas, ciudad) === 356000
);

const unaVenta = [ventas[0]];
const valorPrimeraVenta = ventas[0].cantidad * ventas[0].precio;
mostrarResultado(
  "Versiones de ciudad con una venta",
  totalCiudadCadena(unaVenta, ventas[0].ciudad) === valorPrimeraVenta &&
    totalCiudadUnaPasada(unaVenta, ventas[0].ciudad) === valorPrimeraVenta
);

mostrarResultado(
  "Versiones de ciudad con arreglo vacío",
  totalCiudadCadena([], "Bogotá") === 0 &&
    totalCiudadUnaPasada([], "Bogotá") === 0
);

const ventasGeneradas = generarVentas(10000);
const totalCadena = totalCiudadCadena(ventasGeneradas, "Bogotá");
const totalUnaPasada = totalCiudadUnaPasada(ventasGeneradas, "Bogotá");
mostrarResultado(
  `Versiones de ciudad con 10.000 ventas (${totalCadena} COP)`,
  totalCadena === totalUnaPasada
);
