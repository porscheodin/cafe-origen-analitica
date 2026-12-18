# Café Origen: analítica de ventas

Proyecto de práctica que analiza un conjunto pequeño de ventas de Café Origen usando JavaScript y Node.js. Incluye indicadores con ciclos y métodos de arreglo, agrupaciones por ciudad y producto, un resumen diario y un reporte legible en consola.

## Cómo ejecutarlo

Desde la carpeta del proyecto, con Node.js instalado:

```bash
node src/reporte.js
```

El reporte muestra el resumen general, las ventas por ciudad, las unidades por producto, el top 3 por valor y el resumen del 1 y 7 de septiembre de 2026. El primer día tiene ventas; el segundo no.

Para verificar que los ciclos y métodos de arreglo coinciden y que no reaparecen los errores reportados:

```bash
node src/verificar.js
```

Cada verificación debe terminar en `OK`.

Para generar datos de prueba y comparar el crecimiento de las operaciones:

```bash
node src/medir.js
```

El generador produce ventas aleatorias con productos y ciudades del conjunto definido en el proyecto.
El catálogo de productos y precios se mantiene en `src/catalogo.js`.

Para comparar el tiempo de las versiones original, `Set` y `Map` al buscar clientes recurrentes (1.000, 10.000 y 100.000 ventas):

```bash
node src/medirRecurrentes.js
```

Para comparar fuerza bruta y ventana deslizante con 100.000 días:

```bash
node src/medirSemanas.js
```

El informe [RENDIMIENTO.md](./RENDIMIENTO.md) resume las complejidades, mediciones con distintos tamaños, proyecciones para un millón de ventas y riesgos.

## Preguntas que responde

- ¿Cuánto se vendió y cuántas unidades se vendieron en total?
- ¿Cuál fue el ticket promedio y cuál fue la venta de mayor valor?
- ¿Cuánto se vendió por ciudad, agrupando nombres con espacios sobrantes?
- ¿Cuántas unidades se vendieron por producto?
- ¿Qué tres productos generaron más dinero?
- ¿Qué ventas y qué total corresponden a una fecha, incluso si ese día no hubo ventas?
- ¿Cómo crece el trabajo de los indicadores cuando aumenta el número de ventas?
- ¿Qué clientes aparecen en más de una venta?
- ¿Qué diferencia de tiempo y memoria hay entre calcular ventas por ciudad con una cadena de métodos o en una sola pasada?
- ¿Qué dos productos forman un combo con un presupuesto dado?
- ¿Cuál es el producto más frecuente en cada ciudad?
- ¿Cuál es el primer cliente que aparece una sola vez en el historial?
- ¿Cuál es la ventana de k días con mayores ventas?
- ¿Qué par de productos suma lo más cerca posible del presupuesto sin excederlo?