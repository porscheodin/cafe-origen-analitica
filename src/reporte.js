const ventasDia1 = require("./datos.js");
const catalogo = require("./catalogo.js");
const { generarVentas } = require("./generador.js");
const {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  clientesRecurrentesSet,
  productoEstrellaPorCiudad,
  comboRegalo,
  primerClienteUnico,
  mejorSemana
} = require("./analitica.js");

const anchoEtiqueta = 34;
const formatoCOP = (valor) => `COP ${valor.toLocaleString("es-CO")}`;
const nombreVisible = (nombre) =>
  nombre.charAt(0).toLocaleUpperCase("es-CO") + nombre.slice(1);

function construirDias(ventas) {
  if (ventas.length === 0) {
    return [];
  }

  const totalesPorFecha = new Map();
  for (const venta of ventas) {
    const total = totalesPorFecha.get(venta.fecha) ?? 0;
    totalesPorFecha.set(venta.fecha, total + valorVenta(venta));
  }

  const fechas = [...totalesPorFecha.keys()].sort();
  const inicio = Date.parse(`${fechas[0]}T00:00:00Z`);
  const ultimoDiaConVentas = Date.parse(
    `${fechas[fechas.length - 1]}T00:00:00Z`
  );
  const fin = Math.max(ultimoDiaConVentas, inicio + 6 * 24 * 60 * 60 * 1000);
  const dias = [];

  for (let instante = inicio; instante <= fin; instante += 24 * 60 * 60 * 1000) {
    const fecha = new Date(instante).toISOString().slice(0, 10);
    dias.push({ fecha, total: totalesPorFecha.get(fecha) ?? 0 });
  }

  return dias;
}

function formatearReporte(ventas, origen) {
  const lineas = [`REPORTE DE VENTAS — CAFÉ ORIGEN v1.0`, `Fuente: ${origen}`];

  function mostrarSeccion(titulo) {
    lineas.push("", titulo, "-".repeat(72));
  }

  function mostrarFila(etiqueta, valor) {
    lineas.push(`  ${etiqueta.padEnd(anchoEtiqueta)} ${valor}`);
  }

  mostrarSeccion("RESUMEN GENERAL");

  const mayorVenta = ventaMayor(ventas);
  mostrarFila("Total vendido", formatoCOP(totalVendido(ventas)));
  mostrarFila("Unidades vendidas", unidadesVendidas(ventas).toLocaleString("es-CO"));
  mostrarFila("Ticket promedio", formatoCOP(ticketPromedio(ventas)));
  mostrarFila(
    "Venta de mayor valor",
    mayorVenta
      ? `Venta #${mayorVenta.id} — ${mayorVenta.producto} — ${formatoCOP(valorVenta(mayorVenta))}`
      : "Sin ventas"
  );

  mostrarSeccion("VENTAS POR CIUDAD");
  for (const [ciudad, total] of Object.entries(totalPorCiudad(ventas)).sort(
    ([a], [b]) => a.localeCompare(b, "es-CO")
  )) {
    mostrarFila(nombreVisible(ciudad), formatoCOP(total));
  }

  mostrarSeccion("UNIDADES POR PRODUCTO");
  for (const [producto, unidades] of Object.entries(unidadesPorProducto(ventas)).sort(
    ([a], [b]) => a.localeCompare(b, "es-CO")
  )) {
    mostrarFila(nombreVisible(producto), unidades.toLocaleString("es-CO"));
  }

  mostrarSeccion("TOP 3 PRODUCTOS POR VALOR");
  topProductosPorValor(ventas, 3).forEach(({ producto, total }, indice) => {
    mostrarFila(`${indice + 1}. ${nombreVisible(producto)}`, formatoCOP(total));
  });

  mostrarSeccion("CLIENTES RECURRENTES");
  const recurrentes = clientesRecurrentesSet(ventas);
  mostrarFila("Clientes recurrentes", recurrentes.length.toLocaleString("es-CO"));
  mostrarFila("Muestra", recurrentes.slice(0, 5).join(", ") || "Ninguno");

  mostrarSeccion("PRODUCTO ESTRELLA POR CIUDAD");
  for (const [ciudad, producto] of Object.entries(
    productoEstrellaPorCiudad(ventas)
  ).sort(([a], [b]) => a.localeCompare(b, "es-CO"))) {
    mostrarFila(nombreVisible(ciudad), producto);
  }

  mostrarSeccion("COMBO DE REGALO SUGERIDO");
  const combo = comboRegalo(catalogo, 87000);
  mostrarFila("Presupuesto", formatoCOP(87000));
  mostrarFila(
    "Productos",
    combo ? combo.map(({ producto }) => producto).join(" + ") : "Sin combinación"
  );

  mostrarSeccion("CLIENTE PARA CUPÓN");
  mostrarFila("Primer cliente único", primerClienteUnico(ventas) ?? "Sin cliente único");

  mostrarSeccion("MEJOR SEMANA");
  const dias = construirDias(ventas);
  const semana = dias.length > 0 ? mejorSemana(dias, 7) : null;
  mostrarFila(
    "Semana de mayor venta",
    semana
      ? `${formatoCOP(semana.total)} — inicia ${semana.fechaInicio}`
      : "Sin datos"
  );

  for (const fecha of ["2026-09-01", "2026-09-07"]) {
    const ventasDia = ventasDelDia(ventas, fecha);

    mostrarSeccion(`RESUMEN DEL DÍA: ${fecha}`);
    mostrarFila("Transacciones", ventasDia.length.toLocaleString("es-CO"));
    mostrarFila(
      "Unidades vendidas",
      unidadesVendidas(ventasDia).toLocaleString("es-CO")
    );
    mostrarFila("Total vendido", formatoCOP(totalVendido(ventasDia)));
    mostrarFila("Ticket promedio", formatoCOP(ticketPromedio(ventasDia)));
  }

  return lineas.join("\n");
}

function seleccionarVentas(argumentos) {
  if (argumentos.length > 1) {
    throw new Error("Usa node src/reporte.js [n]");
  }

  if (argumentos.length === 0) {
    return { ventas: ventasDia1, origen: "Datos reales del Día 1" };
  }

  const n = Number(argumentos[0]);
  if (!Number.isSafeInteger(n) || n < 0) {
    throw new RangeError("n debe ser un entero no negativo");
  }

  return {
    ventas: generarVentas(n),
    origen: `${n.toLocaleString("es-CO")} ventas generadas`
  };
}

if (require.main === module) {
  const { ventas, origen } = seleccionarVentas(process.argv.slice(2));
  console.log(formatearReporte(ventas, origen));
}

module.exports = { formatearReporte };
