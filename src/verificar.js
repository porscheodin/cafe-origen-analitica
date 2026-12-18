const ventas = require("./datos.js");
const catalogo = require("./catalogo.js");
const { generarVentas, generarDias } = require("./generador.js");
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
  comboRegaloFuerzaBruta,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  parMasCercano,
  mejorSemanaBruta,
  mejorSemana,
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

function descripcionCombo(combo) {
  return combo === null
    ? null
    : combo.map((producto) => producto.producto).sort().join("|");
}

function agruparIngresosPorDia(ventas) {
  const totalesPorFecha = new Map();

  for (const venta of ventas) {
    const total = totalesPorFecha.get(venta.fecha) ?? 0;
    totalesPorFecha.set(venta.fecha, total + venta.cantidad * venta.precio);
  }

  return [...totalesPorFecha]
    .sort(([fechaA], [fechaB]) => fechaA.localeCompare(fechaB))
    .map(([fecha, total]) => ({ fecha, total }));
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

const combo87Bruto = comboRegaloFuerzaBruta(catalogo, 87000);
const combo87Map = comboRegalo(catalogo, 87000);
mostrarResultado(
  "Combo regalo de 87.000",
  descripcionCombo(combo87Bruto) ===
    "Origen Huila 500 g|Origen Sierra 500 g" &&
    descripcionCombo(combo87Map) === descripcionCombo(combo87Bruto)
);

mostrarResultado(
  "Combo regalo de 61.000 sin combinación",
  comboRegaloFuerzaBruta(catalogo, 61000) === null &&
    comboRegalo(catalogo, 61000) === null
);

mostrarResultado(
  "Combo regalo de 50.000 sin combinación",
  comboRegaloFuerzaBruta(catalogo, 50000) === null &&
    comboRegalo(catalogo, 50000) === null
);

mostrarResultado(
  "Combo no reutiliza un producto",
  comboRegaloFuerzaBruta([catalogo[0]], 84000) === null &&
    comboRegalo([catalogo[0]], 84000) === null
);

const productosEstrella = productoEstrellaPorCiudad(ventas);
mostrarResultado(
  "Producto estrella por ciudad",
  productosEstrella["medellín"] === "Origen Huila 500 g" &&
    productosEstrella["bogotá"] === "Origen Nariño 250 g" &&
    productosEstrella.cali === "Prensa francesa" &&
    productosEstrella.pereira === "Origen Huila 500 g"
);
mostrarResultado(
  "Producto estrella sin ventas",
  Object.keys(productoEstrellaPorCiudad([])).length === 0
);

mostrarResultado(
  "Primer cliente único del Día 1",
  primerClienteUnico(ventas) === "C04"
);
mostrarResultado(
  "Sin cliente único",
  primerClienteUnico([
    { cliente: "C01" },
    { cliente: "C01" }
  ]) === null
);
mostrarResultado("Cliente único con ventas vacías", primerClienteUnico([]) === null);

const diasSeptiembre = agruparIngresosPorDia(ventas);
const semanaBrutaSeptiembre = mejorSemanaBruta(diasSeptiembre, 3);
const semanaSeptiembre = mejorSemana(diasSeptiembre, 3);
mostrarResultado(
  "Mejor ventana de septiembre",
  JSON.stringify(semanaBrutaSeptiembre) === JSON.stringify(semanaSeptiembre) &&
    JSON.stringify(semanaSeptiembre) ===
      JSON.stringify({ total: 565000, fechaInicio: "2026-09-03" })
);

const diasAleatorios = generarDias(100000);
mostrarResultado(
  "Mejores semanas coinciden (100.000 días)",
  JSON.stringify(mejorSemanaBruta(diasAleatorios, 7)) ===
    JSON.stringify(mejorSemana(diasAleatorios, 7))
);

const preciosAntes = catalogo.map((producto) => producto.precio);
const par100 = parMasCercano(catalogo, 100000);
const par140 = parMasCercano(catalogo, 140000);
mostrarResultado(
  "Par más cercano con presupuesto 100.000",
  par100 !== null &&
    descripcionCombo(par100) === "Origen Huila 500 g|Origen Sierra 500 g" &&
    par100.reduce((total, producto) => total + producto.precio, 0) === 87000
);
mostrarResultado(
  "Par más cercano con presupuesto 140.000",
  par140 !== null &&
    descripcionCombo(par140) === "Origen Sierra 500 g|Prensa francesa" &&
    par140.reduce((total, producto) => total + producto.precio, 0) === 140000
);
mostrarResultado("Sin par para presupuesto 40.000", parMasCercano(catalogo, 40000) === null);
mostrarResultado(
  "Par más cercano no modifica el catálogo",
  JSON.stringify(catalogo.map((producto) => producto.precio)) ===
    JSON.stringify(preciosAntes)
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
