const { ventaValida } = require("../v0.1/reporte");

function sumarOperacion(contador) {
  if (contador !== undefined) {
    contador.operaciones++;
  }
}

function generarReporteOptimizado(ventas, contador) {
  if (!Array.isArray(ventas)) {
    throw new TypeError("Se esperaba una lista de ventas.");
  }

  if (contador !== undefined && (!contador || !Number.isSafeInteger(contador.operaciones))) {
    throw new TypeError("El contador debe tener una propiedad operaciones entera.");
  }

  const idsUsados = Object.create(null);
  const totalesPorCiudad = Object.create(null);
  const totalesPorProducto = Object.create(null);
  let cantidadVentas = 0;
  let unidadesTotales = 0;
  let ingresosTotales = 0;

  for (let i = 0; i < ventas.length; i++) {
    sumarOperacion(contador);
    const venta = ventas[i];

    if (!ventaValida(venta)) {
      continue;
    }

    const id = String(venta.id);
    if (Object.prototype.hasOwnProperty.call(idsUsados, id)) {
      continue;
    }
    const ingresoVenta = venta.cantidad * venta.precioUnitario;
    if (!Number.isFinite(ingresosTotales + ingresoVenta)) {
      continue;
    }

    idsUsados[id] = true;
    cantidadVentas++;
    unidadesTotales += venta.cantidad;
    ingresosTotales += ingresoVenta;

    if (!Object.prototype.hasOwnProperty.call(totalesPorCiudad, venta.ciudad)) {
      totalesPorCiudad[venta.ciudad] = {
        ciudad: venta.ciudad,
        ventas: 0,
        unidades: 0,
        ingresos: 0
      };
    }
    const totalCiudad = totalesPorCiudad[venta.ciudad];
    totalCiudad.ventas++;
    totalCiudad.unidades += venta.cantidad;
    totalCiudad.ingresos += ingresoVenta;

    if (!Object.prototype.hasOwnProperty.call(totalesPorProducto, venta.producto)) {
      totalesPorProducto[venta.producto] = {
        producto: venta.producto,
        ventas: 0,
        unidades: 0,
        ingresos: 0
      };
    }
    const totalProducto = totalesPorProducto[venta.producto];
    totalProducto.ventas++;
    totalProducto.unidades += venta.cantidad;
    totalProducto.ingresos += ingresoVenta;
  }

  const ciudades = [];
  const nombresCiudades = Object.keys(totalesPorCiudad);
  for (let i = 0; i < nombresCiudades.length; i++) {
    sumarOperacion(contador);
    ciudades.push(totalesPorCiudad[nombresCiudades[i]]);
  }

  const productos = [];
  const nombresProductos = Object.keys(totalesPorProducto);
  for (let i = 0; i < nombresProductos.length; i++) {
    sumarOperacion(contador);
    productos.push(totalesPorProducto[nombresProductos[i]]);
  }

  // Mantiene el mismo orden por unidades y nombre que v0.1.
  for (let i = 0; i < productos.length - 1; i++) {
    sumarOperacion(contador);
    for (let j = 0; j < productos.length - 1 - i; j++) {
      sumarOperacion(contador);
      const actual = productos[j];
      const siguiente = productos[j + 1];
      const debeIntercambiar =
        actual.unidades < siguiente.unidades ||
        (actual.unidades === siguiente.unidades && actual.producto > siguiente.producto);

      if (debeIntercambiar) {
        productos[j] = siguiente;
        productos[j + 1] = actual;
      }
    }
  }

  return {
    indicadores: {
      ventas: cantidadVentas,
      unidades: unidadesTotales,
      ingresos: ingresosTotales,
      promedioPorVenta: cantidadVentas === 0 ? 0 : ingresosTotales / cantidadVentas
    },
    ciudades: ciudades,
    rankingProductos: productos
  };
}

function imprimirReporte(reporte) {
  const formatoMoneda = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  });

  console.log("=== Analítica Café Origen: v1.0 ===");
  console.log("Ventas válidas: " + reporte.indicadores.ventas);
  console.log("Unidades vendidas: " + reporte.indicadores.unidades);
  console.log("Ingresos: " + formatoMoneda.format(reporte.indicadores.ingresos));
  console.log("Promedio por venta: " + formatoMoneda.format(reporte.indicadores.promedioPorVenta));

  console.log("\nTotales por ciudad:");
  for (let i = 0; i < reporte.ciudades.length; i++) {
    const ciudad = reporte.ciudades[i];
    console.log(
      "- " + ciudad.ciudad +
      ": " + ciudad.ventas + " ventas, " +
      ciudad.unidades + " unidades, " +
      formatoMoneda.format(ciudad.ingresos)
    );
  }

  console.log("\nRanking de productos por unidades:");
  for (let i = 0; i < reporte.rankingProductos.length; i++) {
    const producto = reporte.rankingProductos[i];
    console.log(
      (i + 1) + ". " + producto.producto +
      ": " + producto.unidades + " unidades, " +
      formatoMoneda.format(producto.ingresos)
    );
  }
}

if (require.main === module) {
  const { ventas } = require("../v0.1/datos");
  imprimirReporte(generarReporteOptimizado(ventas));
}

module.exports = { generarReporteOptimizado };
