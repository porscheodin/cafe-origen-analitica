const { performance } = require("node:perf_hooks");
const { generarVentas } = require("./generador.js");
const { formatearReporte } = require("./reporte.js");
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

const tamanos = [10000, 100000];
const repeticiones = 3;
const anchoEtiqueta = 34;
const formatoCOP = (valor) => `COP ${valor.toLocaleString("es-CO")}`;
const nombreVisible = (nombre) =>
  nombre.charAt(0).toLocaleUpperCase("es-CO") + nombre.slice(1);

function formatearReporteV01(ventas) {
  const lineas = [
    "",
    "REPORTE DE VENTAS — CAFÉ ORIGEN",
    "-".repeat(72),
    "",
    "RESUMEN GENERAL",
    "-".repeat(72)
  ];

  function agregarFila(etiqueta, valor) {
    lineas.push(`  ${etiqueta.padEnd(anchoEtiqueta)} ${valor}`);
  }

  function agregarResumenDia(fecha) {
    const ventasDia = ventasDelDia(ventas, fecha);

    lineas.push("", `RESUMEN DEL DÍA: ${fecha}`, "-".repeat(72));
    agregarFila("Transacciones", ventasDia.length.toLocaleString("es-CO"));
    agregarFila(
      "Unidades vendidas",
      unidadesVendidas(ventasDia).toLocaleString("es-CO")
    );
    agregarFila("Total vendido", formatoCOP(totalVendido(ventasDia)));
    agregarFila("Ticket promedio", formatoCOP(ticketPromedio(ventasDia)));
  }

  const mayorVenta = ventaMayor(ventas);
  agregarFila("Total vendido", formatoCOP(totalVendido(ventas)));
  agregarFila("Unidades vendidas", unidadesVendidas(ventas).toLocaleString("es-CO"));
  agregarFila("Ticket promedio", formatoCOP(ticketPromedio(ventas)));
  agregarFila(
    "Venta de mayor valor",
    mayorVenta
      ? `Venta #${mayorVenta.id} — ${mayorVenta.producto} — ${formatoCOP(valorVenta(mayorVenta))}`
      : "Sin ventas"
  );

  lineas.push("", "VENTAS POR CIUDAD", "-".repeat(72));
  for (const [ciudad, total] of Object.entries(totalPorCiudad(ventas)).sort(
    ([a], [b]) => a.localeCompare(b, "es-CO")
  )) {
    agregarFila(nombreVisible(ciudad), formatoCOP(total));
  }

  lineas.push("", "UNIDADES POR PRODUCTO", "-".repeat(72));
  for (const [producto, unidades] of Object.entries(unidadesPorProducto(ventas)).sort(
    ([a], [b]) => a.localeCompare(b, "es-CO")
  )) {
    agregarFila(nombreVisible(producto), unidades.toLocaleString("es-CO"));
  }

  lineas.push("", "TOP 3 PRODUCTOS POR VALOR", "-".repeat(72));
  topProductosPorValor(ventas, 3).forEach(({ producto, total }, indice) => {
    agregarFila(`${indice + 1}. ${nombreVisible(producto)}`, formatoCOP(total));
  });

  agregarResumenDia("2026-09-01");
  agregarResumenDia("2026-09-07");
  return lineas.join("\n");
}

function medirMediana(funcion, ventas) {
  const tiempos = [];
  let caracteres = 0;

  for (let repeticion = 0; repeticion < repeticiones; repeticion += 1) {
    const inicio = performance.now();
    caracteres += funcion(ventas).length;
    tiempos.push(performance.now() - inicio);
  }

  if (caracteres === 0) {
    throw new Error("El reporte no produjo contenido");
  }

  tiempos.sort((a, b) => a - b);
  return tiempos[Math.floor(tiempos.length / 2)];
}

function formatoTiempo(tiempo) {
  return `${tiempo.toFixed(2).replace(".", ",")} ms`;
}

const filas = tamanos.map((n) => {
  const ventas = generarVentas(n);
  const reporteV01 = (registros) => formatearReporteV01(registros);
  const reporteV10 = (registros) =>
    formatearReporte(registros, `${n.toLocaleString("es-CO")} ventas generadas`);

  return [
    n.toLocaleString("es-CO"),
    formatoTiempo(medirMediana(reporteV01, ventas)),
    formatoTiempo(medirMediana(reporteV10, ventas))
  ];
});

console.log(`Mediana de ${repeticiones} ejecuciones; generación fuera del cronómetro.`);
console.log("Las mediciones incluyen los cálculos y el formateo del texto, no su escritura en terminal.");
console.log(["Ventas", "Reporte v0.1", "Reporte v1.0"].join(" | "));
for (const fila of filas) {
  console.log(fila.join(" | "));
}
