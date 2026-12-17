const { generarVentas } = require("./generador.js");
const { clientesRecurrentes } = require("./analitica.js");

const tamanos = [1000, 2000, 4000, 8000, 16000];

clientesRecurrentes(generarVentas(200));

for (const n of tamanos) {
  const ventas = generarVentas(n);
  const etiqueta = `clientesRecurrentes n=${n}`;

  console.time(etiqueta);
  clientesRecurrentes(ventas);
  console.timeEnd(etiqueta);
}
