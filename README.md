# Café Origen — analítica de ventas

## Descripción

Aplicación de consola en Node.js para analizar ventas de Café Origen. Presenta ingresos, unidades, ticket promedio, agrupaciones por ciudad y producto, clientes recurrentes, productos estrella, combos, clientes únicos y la mejor semana. El reporte usa las ventas reales del Día 1 de forma predeterminada o permite generar un conjunto de ventas para análisis de rendimiento.

El proyecto no requiere dependencias externas.

## Cómo ejecutarlo

Ejecuta desde la raíz del repositorio con Node.js instalado:

```bash
# Reporte con los datos reales del Día 1
node src/reporte.js

# Reporte con 100.000 ventas generadas
node src/reporte.js 100000
```

El argumento opcional debe ser un entero no negativo. El catálogo compartido de productos y precios está en `src/catalogo.js`.

### Verificación y mediciones

```bash
# Ejecutar verificaciones funcionales
node src/verificar.js

# Comparar algoritmos para clientes recurrentes
node src/medirRecurrentes.js

# Comparar fuerza bruta y ventana deslizante con 100.000 días
node src/medirSemanas.js

# Comparar el tiempo total de los reportes v0.1 y v1.0
node src/medirReportes.js
```

Las mediciones generan los datos antes de iniciar el cronómetro. Consulta [RENDIMIENTO.md](./RENDIMIENTO.md) para las complejidades y resultados registrados.

## Preguntas que responde

- ¿Cuánto se vendió y cuántas unidades se vendieron?
- ¿Cuál fue el ticket promedio y la venta de mayor valor?
- ¿Cómo se distribuyen los ingresos por ciudad y las unidades por producto?
- ¿Qué productos lideran las ventas por valor y por frecuencia en cada ciudad?
- ¿Qué clientes son recurrentes y cuál es el primer cliente único para un cupón?
- ¿Qué dos productos forman un combo con el presupuesto de regalo?
- ¿Cuál fue la ventana de siete días con mayores ventas?
- ¿Cómo cambia el rendimiento con conjuntos de ventas más grandes?

## Estructura del proyecto

```text
.
├── README.md
├── RENDIMIENTO.md
├── bitacora.txt
└── src/
    ├── analitica.js       # Indicadores y algoritmos de análisis
    ├── catalogo.js        # Productos y precios
    ├── datos.js           # Ventas reales del Día 1
    ├── generador.js       # Generación de ventas y días aleatorios
    ├── medir.js           # Conteo de operaciones
    ├── medirRecurrentes.js
    ├── medirReportes.js
    ├── medirSemanas.js
    ├── reporte.js         # Reporte v1.0
    └── verificar.js       # Verificaciones funcionales
```
