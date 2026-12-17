const ventas = require("./datos.js");
const {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia
} = require("./analitica.js");

const anchoEtiqueta = 34;
const formatoCOP = (valor) => `COP ${valor.toLocaleString("es-CO")}`;
const nombreVisible = (nombre) =>
  nombre.charAt(0).toLocaleUpperCase("es-CO") + nombre.slice(1);

function mostrarSeccion(titulo) {
  console.log(`\n${titulo}`);
  console.log("-".repeat(72));
}

function mostrarFila(etiqueta, valor) {
  console.log(`  ${etiqueta.padEnd(anchoEtiqueta)} ${valor}`);
}

function mostrarResumenDia(fecha) {
  const ventasDia = ventasDelDia(ventas, fecha);

  mostrarSeccion(`RESUMEN DEL DÍA: ${fecha}`);
  mostrarFila("Transacciones", ventasDia.length.toLocaleString("es-CO"));
  mostrarFila("Unidades vendidas", unidadesVendidas(ventasDia).toLocaleString("es-CO"));
  mostrarFila("Total vendido", formatoCOP(totalVendido(ventasDia)));
  mostrarFila("Ticket promedio", formatoCOP(ticketPromedio(ventasDia)));
}

mostrarSeccion("REPORTE DE VENTAS — CAFÉ ORIGEN");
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
for (const [ciudad, total] of Object.entries(totalPorCiudad(ventas)).sort(([a], [b]) =>
  a.localeCompare(b, "es-CO")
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

mostrarResumenDia("2026-09-01");
mostrarResumenDia("2026-09-07");
