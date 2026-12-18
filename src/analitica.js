const ventas = require("./datos.js");

function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
  let total = 0;

  for (const venta of ventas) {
    total += valorVenta(venta);
  }

  return total;
}

function unidadesVendidas(ventas) {
  let unidades = 0;

  for (const venta of ventas) {
    unidades += venta.cantidad;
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
  return texto.trim().toLowerCase();
}

function ventasPorCiudad(ventas, ciudad) {
  return totalCiudadUnaPasada(ventas, ciudad);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const ciudadBuscada = normalizarTexto(ciudad);
  let total = 0;

  for (const venta of ventas) {
    if (normalizarTexto(venta.ciudad) === ciudadBuscada) {
      total += valorVenta(venta);
    }
  }

  return total;
}

function totalCiudadCadena(ventas, ciudad) {
  const ciudadBuscada = normalizarTexto(ciudad);

  return ventas
    .map((venta) => ({
      venta,
      ciudadNormalizada: normalizarTexto(venta.ciudad)
    }))
    .filter((registro) => registro.ciudadNormalizada === ciudadBuscada)
    .map((registro) => valorVenta(registro.venta))
    .reduce((total, valor) => total + valor, 0);
}

function totalVendidoM(ventas) {
  return ventas.reduce((total, venta) => total + valorVenta(venta), 0);
}

function unidadesVendidasM(ventas) {
  return ventas.reduce((unidades, venta) => unidades + venta.cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const ciudadBuscada = normalizarTexto(ciudad);

  return ventas
    .filter((venta) => normalizarTexto(venta.ciudad) === ciudadBuscada)
    .reduce((total, venta) => total + valorVenta(venta), 0);
}

function ventasDelDia(ventas, fecha) {
  return ventas.filter((venta) => venta.fecha === fecha);
}

function totalVendidoInstrumentado(ventas, contador) {
  let total = 0;

  for (const venta of ventas) {
    contador.visitas += 1;
    total += valorVenta(venta);
  }

  return total;
}

function ventaMayorInstrumentada(ventas, contador) {
  let mayor = null;

  for (const venta of ventas) {
    contador.visitas += 1;
    contador.comparaciones += 1;

    if (mayor === null) {
      mayor = venta;
      continue;
    }

    contador.comparaciones += 1;
    if (valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }

  return mayor;
}

function totalPorCiudad(ventas) {
  const totales = {};

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      const ciudad = normalizarTexto(venta.ciudad);
      totales[ciudad] = (totales[ciudad] ?? 0) + valorVenta(venta);
    }
  }

  return totales;
}

function totalPorCiudadInstrumentado(ventas, contador) {
  const totales = {};

  for (const venta of ventas) {
    contador.visitas += 1;
    contador.comparaciones += 1;

    if (venta.cantidad > 0) {
      const ciudad = normalizarTexto(venta.ciudad);
      contador.comparaciones += 1;

      if (Object.hasOwn(totales, ciudad)) {
        totales[ciudad] += valorVenta(venta);
      } else {
        totales[ciudad] = valorVenta(venta);
      }
    }
  }

  return totales;
}

function unidadesPorProducto(ventas) {
  const unidades = {};

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      const producto = normalizarTexto(venta.producto);
      unidades[producto] = (unidades[producto] ?? 0) + venta.cantidad;
    }
  }

  return unidades;
}

function primeraVenta(ventas) {
  return ventas[0];
}

function primeraVentaInstrumentada(ventas, contador) {
  contador.comparaciones += 1;

  if (ventas.length === 0) {
    return undefined;
  }

  contador.visitas += 1;
  return primeraVenta(ventas);
}

function clientesRecurrentes(ventas) {
  const recurrentes = [];

  for (const venta of ventas) {
    const cantidadCompras = ventas.filter(
      (otraVenta) => otraVenta.cliente === venta.cliente
    ).length;

    if (
      cantidadCompras > 1 &&
      !recurrentes.includes(venta.cliente)
    ) {
      recurrentes.push(venta.cliente);
    }
  }

  return recurrentes;
}

function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();

  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }

  return [...recurrentes];
}

function comprasPorCliente(ventas) {
  const compras = new Map();

  for (const venta of ventas) {
    const cantidad = compras.get(venta.cliente) ?? 0;
    compras.set(venta.cliente, cantidad + 1);
  }

  return compras;
}

function clientesRecurrentesMap(ventas) {
  const recurrentes = [];

  for (const [cliente, cantidad] of comprasPorCliente(ventas)) {
    if (cantidad > 1) {
      recurrentes.push(cliente);
    }
  }

  return recurrentes;
}

function comboRegaloFuerzaBruta(catalogo, valor) {
  for (let indice = 0; indice < catalogo.length; indice += 1) {
    for (let siguiente = indice + 1; siguiente < catalogo.length; siguiente += 1) {
      if (catalogo[indice].precio + catalogo[siguiente].precio === valor) {
        return [catalogo[indice], catalogo[siguiente]];
      }
    }
  }

  return null;
}

function comboRegalo(catalogo, valor) {
  const productosVistos = new Map();

  for (const producto of catalogo) {
    const complemento = valor - producto.precio;

    if (productosVistos.has(complemento)) {
      return [productosVistos.get(complemento), producto];
    }

    productosVistos.set(producto.precio, producto);
  }

  return null;
}

function productoEstrellaPorCiudad(ventas) {
  const frecuenciasPorCiudad = new Map();

  for (const venta of ventas) {
    const ciudad = normalizarTexto(venta.ciudad);
    let frecuenciasPorProducto = frecuenciasPorCiudad.get(ciudad);

    if (frecuenciasPorProducto === undefined) {
      frecuenciasPorProducto = new Map();
      frecuenciasPorCiudad.set(ciudad, frecuenciasPorProducto);
    }

    const frecuencia = frecuenciasPorProducto.get(venta.producto) ?? 0;
    frecuenciasPorProducto.set(venta.producto, frecuencia + 1);
  }

  const productosEstrella = [];

  for (const [ciudad, frecuencias] of frecuenciasPorCiudad) {
    let productoEstrella;
    let maximaFrecuencia = 0;

    for (const [producto, frecuencia] of frecuencias) {
      if (frecuencia > maximaFrecuencia) {
        productoEstrella = producto;
        maximaFrecuencia = frecuencia;
      }
    }

    productosEstrella.push([ciudad, productoEstrella]);
  }

  return Object.fromEntries(productosEstrella);
}

function primerClienteUnico(ventas) {
  const frecuencias = new Map();

  for (const venta of ventas) {
    const frecuencia = frecuencias.get(venta.cliente) ?? 0;
    frecuencias.set(venta.cliente, frecuencia + 1);
  }

  for (const venta of ventas) {
    if (frecuencias.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }

  return null;
}

function parMasCercano(precios, presupuesto) {
  const ordenados = [...precios].sort((a, b) => a.precio - b.precio);
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejorPar = null;
  let mejorSuma = -Infinity;

  while (izquierda < derecha) {
    const suma = ordenados[izquierda].precio + ordenados[derecha].precio;

    if (suma > presupuesto) {
      derecha -= 1;
    } else {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = [ordenados[izquierda], ordenados[derecha]];
      }

      izquierda += 1;
    }
  }

  return mejorPar;
}

function validarVentanaDias(dias, k) {
  if (!Array.isArray(dias) || !Number.isInteger(k) || k < 1 || k > dias.length) {
    throw new RangeError("k debe ser un entero entre 1 y la cantidad de días");
  }
}

function mejorSemanaBruta(dias, k) {
  validarVentanaDias(dias, k);

  let mejorTotal = -Infinity;
  let mejorInicio = 0;

  for (let inicio = 0; inicio <= dias.length - k; inicio += 1) {
    let total = 0;

    for (let desplazamiento = 0; desplazamiento < k; desplazamiento += 1) {
      total += dias[inicio + desplazamiento].total;
    }

    if (total > mejorTotal) {
      mejorTotal = total;
      mejorInicio = inicio;
    }
  }

  return { total: mejorTotal, fechaInicio: dias[mejorInicio].fecha };
}

function mejorSemana(dias, k) {
  validarVentanaDias(dias, k);

  let total = 0;
  for (let indice = 0; indice < k; indice += 1) {
    total += dias[indice].total;
  }

  let mejorTotal = total;
  let mejorInicio = 0;

  for (let entra = k; entra < dias.length; entra += 1) {
    total += dias[entra].total - dias[entra - k].total;

    if (total > mejorTotal) {
      mejorTotal = total;
      mejorInicio = entra - k + 1;
    }
  }

  return { total: mejorTotal, fechaInicio: dias[mejorInicio].fecha };
}

function topProductosPorValor(ventas, k) {
  const totales = ventas
    .filter((venta) => venta.cantidad > 0)
    .reduce((acumulados, venta) => {
      const producto = normalizarTexto(venta.producto);
      acumulados[producto] = (acumulados[producto] ?? 0) + valorVenta(venta);
      return acumulados;
    }, {});

  return Object.entries(totales)
    .map(([producto, total]) => ({ producto, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, k);
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  ventasDelDia,
  totalVendidoInstrumentado,
  ventaMayorInstrumentada,
  totalPorCiudadInstrumentado,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  primeraVenta,
  primeraVentaInstrumentada,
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
  mejorSemana
};

if (require.main === module) {
  console.log("Total Vendido: $", totalVendido(ventas));
  console.log("Unidades Vendidas:", unidadesVendidas(ventas));
  console.log("Venta Mayor:", ventaMayor(ventas));
  console.log("Ticket Promedio: $", ticketPromedio(ventas));
  console.log("Ventas en Medellín: $", ventasPorCiudad(ventas, "  MEDELLÍN  "));
}
