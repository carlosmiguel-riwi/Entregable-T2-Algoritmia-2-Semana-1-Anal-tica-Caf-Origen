# Bitácora de casos borde — v0.1

| Caso | Ejemplo | Manejo |
| --- | --- | --- |
| Lista vacía | `[]` | Reporte válido con ventas, unidades e ingresos en cero. |
| Campo de texto vacío | Ciudad `""` o producto con solo espacios | Se descarta el registro. |
| Identificador repetido | Dos ventas con el mismo `id` | Se conserva la primera; las siguientes se descartan. |
| Ceros y negativos | Cantidad `0`, cantidad negativa, precio `0` o negativo | Se descarta la venta; cantidad debe ser entero positivo y precio finito positivo. |
| Valores extremos | Cantidad `1000000` y precio `1000000`; ingreso individual o acumulado que desborda el rango numérico | Se aceptan ingresos finitos; se descarta la venta si su ingreso o la suma acumulada no es finita. |
| `null` | Un elemento de la lista es `null` | Se descarta sin detener el reporte. |
| Campos faltantes | Falta `precioUnitario` o `fecha` | Se descarta el registro. |
| Fecha inválida | `"2026-02-30"` o formato distinto de `AAAA-MM-DD` | Se descarta el registro. |

Las reglas se verifican al ejecutar `node v0.1/reporte.js`. Los ejemplos de datos
de prueba están en `reporte.js`; los casos ilustrativos también aparecen
comentados en `datos.js`.
