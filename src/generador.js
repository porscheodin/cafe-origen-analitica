const catalogo = require("./catalogo.js");
const CIUDADES = ["Bogotá", "Medellín", "Cali", "Pereira"];

function elegirAzar(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

function generarVentas(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("n debe ser un entero no negativo");
  }

  const maxClientes = Math.max(1, Math.floor(n / 3));
  const ventas = [];

  for (let indice = 0; indice < n; indice += 1) {
    const numeroCliente = Math.floor(Math.random() * maxClientes) + 1;
    const producto = elegirAzar(catalogo);

    ventas.push({
      id: indice + 1,
      fecha: "2026-09-01",
      cliente: `C${String(numeroCliente).padStart(2, "0")}`,
      producto: producto.producto,
      ciudad: elegirAzar(CIUDADES),
      cantidad: Math.floor(Math.random() * 5) + 1,
      precio: producto.precio
    });
  }

  return ventas;
}

function generarDias(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("n debe ser un entero no negativo");
  }

  const dias = [];

  for (let indice = 0; indice < n; indice += 1) {
    dias.push({
      fecha: `Día ${indice + 1}`,
      total: Math.floor(Math.random() * 500001)
    });
  }

  return dias;
}

module.exports = { generarVentas, generarDias };
