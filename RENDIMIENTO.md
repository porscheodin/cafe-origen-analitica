# Rendimiento del motor de analítica

## Alcance de las mediciones

Los tiempos originales se midieron en una sola ejecución de cada función con el mismo arreglo de 10.000 ventas, generado por `generarVentas(10000)`. Las mediciones de clientes recurrentes se actualizaron aparte: mediana de tres ejecuciones en cada tamaño, con generación fuera del cronómetro. Los tiempos son orientativos: pueden cambiar según el equipo, la carga y los datos aleatorios. Las funciones instrumentadas reportan conteos exactos según sus contadores; ese conteo no incluye el control interno del ciclo ni operaciones aritméticas.

Para la proyección se supone el mismo catálogo fijo del generador (cuatro ciudades y cinco productos), salvo donde se indica el peor caso. Se extrapola linealmente multiplicando el tiempo de n=10.000 por 100 para funciones O(n), y cuadráticamente por 10.000 para funciones O(n²). No se ejecutó el caso de un millón de ventas.

## Funciones del motor

`n` es la cantidad de registros (ventas o días), `m` el número de coincidencias, `p` el número de productos distintos por grupo, `r` la cantidad de productos del catálogo, `k` el tamaño de la ventana o del resultado top, `s` el largo de una cadena, `d` el número de fechas distintas y `L` la cantidad de días del intervalo construido.

| Función | Qué hace | Complejidad temporal | Complejidad espacial | Justificación | Operaciones/tiempo con 10.000 ventas |
|---|---|---:|---:|---|---:|
| `valorVenta` | Multiplica cantidad por precio para una venta. | O(1) | O(1) | Un número fijo de accesos y una multiplicación. | 10.000 llamadas: 0,562 ms |
| `totalVendido` | Suma el valor de todas las ventas. | O(n) | O(1) | Un recorrido y un acumulador. | 10.000 visitas: 1,318 ms |
| `unidadesVendidas` | Suma las cantidades. | O(n) | O(1) | Un recorrido y un acumulador. | 10.000 visitas: 0,487 ms |
| `ventaMayor` | Devuelve el registro de mayor valor. | O(n) | O(1) | Compara cada venta contra el máximo guardado. | 10.000 visitas: 0,754 ms |
| `ticketPromedio` | Divide el valor total entre las ventas con cantidad positiva. | O(n) | O(1) | Un recorrido, total y conteo. | 10.000 visitas: 1,078 ms |
| `normalizarTexto` | Quita espacios externos y convierte el texto a minúsculas. | O(s) | O(s) | `trim`/`toLowerCase` procesan la cadena; s está acotado para nombres del catálogo. | 10.000 ciudades normalizadas: 0,806 ms (cuerpo de la función) |
| `ventasPorCiudad` | Devuelve el total de una ciudad; delega en la pasada única. | O(n) | O(1) | Revisa todas las ventas y conserva solo un acumulador. | 10.000 ventas: 0,301 ms |
| `totalCiudadUnaPasada` | Calcula el total de una ciudad con `for...of`. | O(n) | O(1) | Un recorrido, ciudad buscada y total; no crea arreglos. | 10.000 visitas: 0,366 ms |
| `totalCiudadCadena` | Calcula el total con `map`, `filter`, `map` y `reduce`. | O(n) | O(n) | Hasta cuatro recorridos lineales; tres arreglos intermedios. El segundo `map` y `reduce` recorren m coincidencias. | 10.000 ventas: 1,187 ms |
| `totalVendidoM` | Suma valores con `reduce`. | O(n) | O(1) | `reduce` conserva un único acumulador escalar. | 10.000 visitas: 0,235 ms |
| `unidadesVendidasM` | Suma cantidades con `reduce`. | O(n) | O(1) | `reduce` conserva un único acumulador escalar. | 10.000 visitas: 0,139 ms |
| `ventasPorCiudadM` | Filtra una ciudad y suma el valor de sus ventas. | O(n) | O(n) | Recorre para filtrar y luego suma m coincidencias; `filter` crea un arreglo. | 10.000 ventas: 0,484 ms |
| `ventasDelDia` | Devuelve las ventas de una fecha. | O(n) | O(n) | Revisa todos los registros y crea el arreglo de resultados. | 10.000 ventas: 0,196 ms |
| `totalVendidoInstrumentado` | Suma ventas y cuenta visitas. | O(n) | O(1) | Un recorrido y estado escalar; se excluye el contador recibido. | 10.000 operaciones (10.000 visitas): 0,417 ms |
| `ventaMayorInstrumentada` | Busca la venta mayor y cuenta visitas/comparaciones. | O(n) | O(1) | Un recorrido; se excluye el contador recibido. | 29.999 operaciones (10.000 visitas, 19.999 comparaciones): 0,598 ms |
| `totalPorCiudadInstrumentado` | Agrupa ingresos por ciudad y cuenta operaciones. | O(n) | O(c) | Un recorrido y un objeto con hasta c ciudades; se excluye el contador recibido. | 30.000 operaciones (10.000 visitas, 20.000 comparaciones): 1,359 ms |
| `totalPorCiudad` | Agrupa el valor vendido por ciudad. | O(n) | O(c) | Un recorrido y un objeto con c ciudades distintas. | 10.000 visitas: 1,048 ms |
| `unidadesPorProducto` | Agrupa unidades vendidas por producto. | O(n) | O(p) | Un recorrido y un objeto con p productos distintos. | 10.000 visitas: 1,240 ms |
| `primeraVenta` | Devuelve el primer registro del arreglo. | O(1) | O(1) | Acceso directo al índice cero. | 1 acceso: 0,049 ms |
| `primeraVentaInstrumentada` | Devuelve la primera venta y cuenta operaciones. | O(1) | O(1) | Comprobación y acceso directo; se excluye el contador recibido. | 2 operaciones (1 visita, 1 comparación): 0,059 ms |
| `clientesRecurrentes` | Busca qué clientes aparecen en más de una venta. | O(n²) | O(n) | Hace un `filter` de n ventas por cada venta y puede recorrer `recurrentes` con `includes`; almacena resultados y temporales lineales. | 1.000 ventas: 12,72 ms; 10.000: 1.192,68 ms (medianas de 3) |
| `clientesRecurrentesSet` | Detecta segundas apariciones con conjuntos de vistos y recurrentes. | O(n) esperado | O(u) | Una pasada y dos `Set`, donde u es el número de clientes distintos. | 1.000: 0,32 ms; 10.000: 0,65 ms; 100.000: 7,23 ms (medianas de 3) |
| `comprasPorCliente` + `clientesRecurrentesMap` | Cuenta compras por cliente en un `Map` y devuelve los conteos mayores que 1. | O(n) esperado | O(u) | Una pasada para contar y otra por las u entradas del mapa. | 1.000: 0,15 ms; 10.000: 0,69 ms; 100.000: 8,33 ms (medianas de 3) |
| `comboRegaloFuerzaBruta` | Prueba todos los pares del catálogo. | O(r²) | O(1) | Compara los precios de cada par distinto de productos. | No medido |
| `comboRegalo` | Busca un complemento de precio con un `Map`. | O(r) esperado | O(r) | Una pasada por r productos y almacenamiento de precios vistos. | No medido |
| `productoEstrellaPorCiudad` | Cuenta productos por ciudad con mapas anidados y devuelve el más frecuente. | O(n) esperado | O(n) | Una visita por venta; almacena frecuencias de ciudades y productos. | No medido |
| `primerClienteUnico` | Devuelve el primer cliente cuya frecuencia es uno. | O(n) esperado | O(u) | Cuenta en un `Map` y vuelve a recorrer las ventas respetando su orden. | No medido |
| `mejorSemanaBruta` | Suma desde cero cada ventana contigua de k días. | O((n-k+1)k), O(nk) | O(1) | Vuelve a sumar k totales por cada inicio posible. | 100.000 días, k=7: 1,21 ms (mediana de 3) |
| `mejorSemana` | Actualiza una suma con el día que entra y el que sale. | O(n) | O(1) | Calcula la primera ventana y luego hace una actualización constante por día. | 100.000 días, k=7: 0,35 ms (mediana de 3) |
| `parMasCercano` | Ordena una copia del catálogo y recorre con dos punteros. | O(r log r) | O(r) | Ordenar cuesta O(r log r); el recorrido de dos punteros agrega O(r). | Catálogo de r productos; no medido |
| `generarDias` | Genera días con totales aleatorios. | O(n) | O(n) | Crea un objeto por día generado. | Incluido fuera del cronómetro |
| `construirDias` | Agrupa ventas por fecha y completa el intervalo para la ventana semanal. | O(n + d log d + L) | O(d + L) | Agrega ventas, ordena fechas distintas y materializa los días del intervalo. | Parte de `formatearReporte` |
| `seleccionarVentas` | Elige el Día 1 o genera n ventas según el argumento CLI. | O(n) | O(n) | O(1) en modo Día 1; la generación domina en modo n. | Incluido fuera del cronómetro |
| `formatearReporte` | Calcula y formatea las secciones del reporte v1.0. | O(n + d log d + L + c log c + p log p) esperado | O(n + L) | Ejecuta los análisis, ordena las secciones y construye el texto. | Comparación de reporte abajo |
| `topProductosPorValor` | Agrupa ingresos por producto, ordena y devuelve los primeros k. | O(n + p log p) | O(n) | Filtra y agrupa; después ordena p grupos. Con el catálogo fijo actual p≤5, el tiempo es O(n); si p puede crecer hasta n, es O(n log n). | 10.000 ventas, 5 productos: 1,316 ms |

En las funciones instrumentadas, c representa ciudades distintas (c≤n). `r` es la cantidad de productos del catálogo; `u` es la cantidad de clientes distintos. El espacio del contador pasado por argumento pertenece a quien llama y no se suma al espacio auxiliar de la función.

## Proyección

Estimación para procesar 1.000.000 de ventas, calculada a partir de las mediciones anteriores. Para las funciones O(1), el tiempo se mantiene aproximadamente constante. Para `clientesRecurrentes`, se multiplica el tiempo observado por (1.000.000 / 10.000)². Estas cifras no incluyen generar el millón de registros; el reporte completo tampoco incluye el costo de imprimir una salida extensa.

| Función / sección del reporte | Proyección para 1.000.000 | Supuesto |
|---|---:|---|
| `valorVenta` (1.000.000 llamadas) | 56,2 ms | 100× el tiempo de 10.000 llamadas. |
| `totalVendido` | 131,8 ms | O(n), 100×. |
| `unidadesVendidas` | 48,7 ms | O(n), 100×. |
| `ventaMayor` | 75,4 ms | O(n), 100×. |
| `ticketPromedio` | 107,8 ms | O(n), 100×. |
| `normalizarTexto` (1.000.000 cadenas cortas) | 80,6 ms | 100× las 10.000 llamadas equivalentes. |
| `ventasPorCiudad` | 30,1 ms | O(n), 100×. |
| `totalCiudadUnaPasada` | 36,6 ms | O(n), 100×. |
| `totalCiudadCadena` | 118,7 ms | O(n), 100×; requiere memoria para arreglos intermedios grandes. |
| `totalVendidoM` | 23,5 ms | O(n), 100×. |
| `unidadesVendidasM` | 13,9 ms | O(n), 100×. |
| `ventasPorCiudadM` | 48,4 ms | O(n), 100×, además de su arreglo temporal. |
| `ventasDelDia` | 19,6 ms | O(n), 100×, además del arreglo resultado. |
| `totalVendidoInstrumentado` | 41,7 ms | O(n), 100×. |
| `ventaMayorInstrumentada` | 59,8 ms | O(n), 100×. |
| `totalPorCiudadInstrumentado` | 135,9 ms | O(n), 100×; cuatro ciudades del generador. |
| `totalPorCiudad` | 104,8 ms | O(n), 100×; cuatro ciudades del generador. |
| `unidadesPorProducto` | 124,0 ms | O(n), 100×; cinco productos del generador. |
| `primeraVenta` | ≈0,05 ms | O(1), no crece con n. |
| `primeraVentaInstrumentada` | ≈0,06 ms | O(1), no crece con n. |
| `clientesRecurrentes` | ≈11.927 s (3 h 19 min) | O(n²), 10.000× la mediana reciente con 10.000 ventas; estimación sensible a datos y equipo. |
| `clientesRecurrentesSet` | ≈72 ms | O(n) esperado, 10× la mediana de 100.000 ventas; espacio O(u). |
| `comprasPorCliente` + `clientesRecurrentesMap` | ≈83 ms | O(n) esperado, 10× la mediana de 100.000 ventas; espacio O(u). |
| `topProductosPorValor` | ≈131,6 ms | 100× si se mantiene el catálogo de cinco productos. Si p crece con n, puede acercarse a 197 ms por el ordenamiento O(n log n). |
| Reporte v0.1 | 33,16 ms para 100.000 ventas | Mediana de tres renderizados; generación y escritura a terminal excluidas. |
| Reporte v1.0 | 54,57 ms para 100.000 ventas | Mediana de tres renderizados con las secciones nuevas; generación y escritura a terminal excluidas. |

El reporte general estima: venta mayor, total, unidades y promedio; agrupaciones por ciudad y producto; top 3; y dos resúmenes diarios. Con un millón de ventas, el caso es viable en estas funciones lineales, pero no se recomienda calcular clientes recurrentes con el algoritmo actual.

## Riesgos

Ordenados de mayor a menor riesgo para conjuntos grandes:

1. **`clientesRecurrentes` — muy alto.** Su tiempo cuadrático fue de 1,19 s con 10.000 ventas; la proyección para un millón supera tres horas. Tanto el `filter` por cada venta como `includes` pueden volver a recorrer colecciones.
2. **`totalCiudadCadena` — alto en memoria.** El tiempo sigue siendo lineal, pero crea tres arreglos intermedios que pueden acercarse al tamaño de la entrada, elevando asignaciones y presión sobre el recolector de basura.
3. **`ventasPorCiudadM` y `ventasDelDia` — medio.** Son lineales, pero materializan arreglos de resultados de hasta n elementos.
4. **`topProductosPorValor` — medio, condicionado al catálogo.** Con los cinco productos fijos, el costo es lineal. Si los productos distintos aumentan junto con n, el ordenamiento puede pasar a O(n log n), además del espacio para grupos y arreglos.
5. **`totalPorCiudad`, `totalPorCiudadInstrumentado` y `unidadesPorProducto` — bajo a medio.** El tiempo es lineal y el espacio depende de la cantidad de claves distintas. Hoy los catálogos mantienen ese número pequeño.
6. **El resto de las funciones — bajo.** Recorren una vez (O(n)) con espacio auxiliar constante, o acceden al primer registro en O(1). El factor constante de varias pasadas no cambia la clase de complejidad.

El criterio combina la tasa de crecimiento temporal, el tiempo medido/proyectado y la memoria auxiliar que puede crecer con n; no compara solamente milisegundos de una ejecución.

## Optimización implementada

Se añadieron `clientesRecurrentesSet`, que conserva clientes vistos y recurrentes en conjuntos, y `comprasPorCliente`, que construye un mapa de frecuencias usado por `clientesRecurrentesMap`. Ambas alternativas reducen el tiempo esperado a O(n), a cambio de O(u) espacio adicional. La bitácora registra la metodología, ejemplos de borde, verificación y tabla de mediciones para 1.000, 10.000 y 100.000 ventas. Las medianas de tres ejecuciones se obtienen con `node src/medirRecurrentes.js`; la versión original se omite en 100.000 ventas por su costo cuadrático.

## Comparación de reportes v0.1 y v1.0

v0.1 corresponde al reporte del commit `3e29144` (resumen general, ciudad, productos y dos resúmenes diarios). v1.0 incluye además clientes recurrentes, producto estrella por ciudad, combo sugerido, cliente para cupón y mejor semana.

Se usaron los mismos arreglos generados para ambas versiones. La tabla muestra la mediana de tres ejecuciones de los cálculos y el formateo del texto; generación de ventas y escritura en terminal quedan fuera del cronómetro. Para repetir:

```bash
node src/medirReportes.js
```

| Ventas | Reporte v0.1 | Reporte v1.0 |
|---:|---:|---:|
| 10.000 | 3,86 ms | 6,97 ms |
| 100.000 | 33,16 ms | 54,57 ms |

El reporte v1.0 tarda más por sus análisis adicionales, pero las implementaciones optimizadas mantienen el procesamiento de 100.000 ventas por debajo de 60 ms en esta medición. Los tiempos dependen del equipo y de los datos aleatorios.
