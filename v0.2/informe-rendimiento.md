# Informe de rendimiento — v0.2

## Conteo de operaciones

Los datos de prueba tienen IDs únicos y distribuyen las ventas entre tres
ciudades y tres productos. El contador de v0.1 suma las iteraciones de los
ciclos principales, las comparaciones de búsqueda lineal y las comparaciones
del ordenamiento. No suma validaciones de costo constante ni la escritura del
reporte. Los valores se generan al ejecutar `node v0.2/medir-operaciones.js`.

| n (ventas) | Operaciones contadas |
| ---: | ---: |
| 10 | 92 |
| 100 | 5 447 |
| 500 | 127 247 |
| 1000 | 504 497 |

## Complejidad de los algoritmos

| Algoritmo de v0.1 | Big O | Justificación |
| --- | --- | --- |
| Validar una venta | O(1) | Comprueba un número fijo de campos y calcula un ingreso. |
| Detectar IDs repetidos | O(n²) | Por cada venta válida puede recorrer todos los IDs aceptados. |
| Buscar ciudad y producto para acumular | O(n·c + n·p) | Cada venta busca linealmente en las ciudades `c` y productos `p` ya encontrados. |
| Ordenar el ranking de productos | O(p²) | El ordenamiento burbuja compara pares en ciclos anidados. |
| Generar el reporte completo | O(n²) en el peor caso | El escaneo de IDs puede comparar n ventas con hasta n IDs; la agregación y ordenación añaden `O(n·c + n·p + p²)`. |

`n` es el número de ventas válidas; `c` es la cantidad de ciudades distintas y
`p` la cantidad de productos distintos. En el caso general, `c` y `p` pueden
crecer hasta `n`, por lo que las búsquedas lineales y el ranking pueden ser
cuadráticos.
