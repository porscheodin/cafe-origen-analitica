const PRODUCTOS = [
  { producto: "Origen Huila 500 g", precio: 42000 },
  { producto: "Origen Nariño 250 g", precio: 26000 },
  { producto: "Prensa francesa", precio: 95000 },
  { producto: "Origen Sierra 500 g", precio: 45000 },
  { producto: "Molino manual", precio: 120000 }
];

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
    const producto = elegirAzar(PRODUCTOS);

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

module.exports = { generarVentas };
