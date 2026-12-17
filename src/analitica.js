const ventas = require('./datos.js');

function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
  let total = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
    }
  }

  return total;
}

function unidadesVendidas(ventas) {
  let unidades = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      unidades += venta.cantidad;
    }
  }

  return unidades;
}

function ventaMayor(ventas) {
  let mayor = null;

  for (const venta of ventas) {
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }

  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let ventasValidas = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      ventasValidas += 1;
    }
  }

  return ventasValidas === 0 ? 0 : total / ventasValidas;
}

function normalizarTexto(texto) {
  return texto.normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase();
}

function ventasPorCiudad(ventas, ciudad) {
  let total = 0;
  const ciudadBuscada = normalizarTexto(ciudad);

  for (const venta of ventas) {
    if (normalizarTexto(venta.ciudad) === ciudadBuscada && venta.cantidad > 0) {
      total += valorVenta(venta);
    }
  }

  return total;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad
};

console.log("Total Vendido: $", totalVendido(ventas));
console.log("Unidades Vendidas:", unidadesVendidas(ventas));
console.log("Venta Mayor:", ventaMayor(ventas));
console.log("Ticket Promedio: $", ticketPromedio(ventas));
console.log("Ventas en Medellín: $", ventasPorCiudad(ventas, "  MEDELLÍN  "));

