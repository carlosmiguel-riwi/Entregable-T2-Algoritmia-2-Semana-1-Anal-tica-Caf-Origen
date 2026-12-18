const { ventas } = require("./datos");

function fechaValida(fecha) {
  if (typeof fecha !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return false;
  }

  const fechaConvertida = Date.parse(fecha);
  if (!Number.isFinite(fechaConvertida)) {
    return false;
  }

  return new Date(fechaConvertida).toISOString().slice(0, 10) === fecha;
}

function ventaValida(venta) {
  if (venta === null || typeof venta !== "object" || Array.isArray(venta)) {
    return false;
  }

  if (!Number.isSafeInteger(venta.id) || venta.id <= 0) {
    return false;
  }

  if (typeof venta.ciudad !== "string" || venta.ciudad.trim() === "") {
    return false;
  }

  if (typeof venta.producto !== "string" || venta.producto.trim() === "") {
    return false;
  }

  if (!Number.isSafeInteger(venta.cantidad) || venta.cantidad <= 0) {
    return false;
  }

  if (!Number.isFinite(venta.precioUnitario) || venta.precioUnitario <= 0) {
    return false;
  }

  if (!fechaValida(venta.fecha)) {
    return false;
  }

  return Number.isFinite(venta.cantidad * venta.precioUnitario);
}

function sumarOperacion(contador) {
  if (contador !== undefined) {
    contador.operaciones++;
  }
}

function buscarPorNombre(lista, nombre, propiedad, contador) {
  for (let i = 0; i < lista.length; i++) {
    sumarOperacion(contador);
    if (lista[i][propiedad] === nombre) {
      return lista[i];
    }
  }

  return null;
}

function generarReporte(listaVentas, contador) {
  if (!Array.isArray(listaVentas)) {
    throw new TypeError("Se esperaba una lista de ventas.");
  }

  if (contador !== undefined && (!contador || !Number.isSafeInteger(contador.operaciones))) {
    throw new TypeError("El contador debe tener una propiedad operaciones entera.");
  }

  const idsUsados = [];
  const ciudades = [];
  const productos = [];
  let cantidadVentas = 0;
  let unidadesTotales = 0;
  let ingresosTotales = 0;

  for (let i = 0; i < listaVentas.length; i++) {
    sumarOperacion(contador);
    const venta = listaVentas[i];

    if (!ventaValida(venta)) {
      continue;
    }

    let idRepetido = false;
    for (let j = 0; j < idsUsados.length; j++) {
      sumarOperacion(contador);
      if (idsUsados[j] === venta.id) {
        idRepetido = true;
        break;
      }
    }

    if (idRepetido) {
      continue;
    }

    const ingresoVenta = venta.cantidad * venta.precioUnitario;
    if (!Number.isFinite(ingresosTotales + ingresoVenta)) {
      continue;
    }

    idsUsados.push(venta.id);
    cantidadVentas++;
    unidadesTotales += venta.cantidad;
    ingresosTotales += ingresoVenta;

    let totalCiudad = buscarPorNombre(ciudades, venta.ciudad, "ciudad", contador);
    if (totalCiudad === null) {
      totalCiudad = { ciudad: venta.ciudad, ventas: 0, unidades: 0, ingresos: 0 };
      ciudades.push(totalCiudad);
    }
    totalCiudad.ventas++;
    totalCiudad.unidades += venta.cantidad;
    totalCiudad.ingresos += ingresoVenta;

    let totalProducto = buscarPorNombre(productos, venta.producto, "producto", contador);
    if (totalProducto === null) {
      totalProducto = { producto: venta.producto, ventas: 0, unidades: 0, ingresos: 0 };
      productos.push(totalProducto);
    }
    totalProducto.ventas++;
    totalProducto.unidades += venta.cantidad;
    totalProducto.ingresos += ingresoVenta;
  }

  // Ordena por unidades vendidas y luego por nombre.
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

  console.log("=== Analítica Café Origen: v0.1 ===");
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

function probarCasosBorde() {
  let pruebasCorrectas = 0;
  let totalPruebas = 0;

  function comprobar(nombre, condicion) {
    totalPruebas++;
    if (condicion) {
      pruebasCorrectas++;
      console.log("OK - " + nombre);
    } else {
      console.error("FALLO - " + nombre);
    }
  }

  const ventaBase = {
    id: 1,
    ciudad: "Bogota",
    producto: "Espresso",
    cantidad: 2,
    precioUnitario: 100,
    fecha: "2026-03-06"
  };

  const reporteVacio = generarReporte([]);
  comprobar(
    "lista vacía produce indicadores en cero",
    reporteVacio.indicadores.ventas === 0 &&
      reporteVacio.indicadores.unidades === 0 &&
      reporteVacio.indicadores.ingresos === 0
  );

  const reporteRepetido = generarReporte([
    ventaBase,
    Object.assign({}, ventaBase, { ciudad: "Cali", precioUnitario: 500 })
  ]);
  comprobar(
    "conserva la primera venta cuando el ID está repetido",
    reporteRepetido.indicadores.ventas === 1 &&
      reporteRepetido.indicadores.ingresos === 200
  );

  const reporteCerosNegativos = generarReporte([
    Object.assign({}, ventaBase, { id: 2, cantidad: 0 }),
    Object.assign({}, ventaBase, { id: 3, cantidad: -1 }),
    Object.assign({}, ventaBase, { id: 4, precioUnitario: 0 }),
    Object.assign({}, ventaBase, { id: 5, precioUnitario: -10 })
  ]);
  comprobar("rechaza cantidades y precios cero o negativos", reporteCerosNegativos.indicadores.ventas === 0);

  const reporteExtremos = generarReporte([
    Object.assign({}, ventaBase, { id: 6, cantidad: 1000000, precioUnitario: 1000000 }),
    Object.assign({}, ventaBase, { id: 7, cantidad: 1, precioUnitario: Number.MAX_VALUE }),
    Object.assign({}, ventaBase, { id: 8, cantidad: 1, precioUnitario: Number.MAX_VALUE }),
    Object.assign({}, ventaBase, { id: 9, cantidad: 2, precioUnitario: Number.MAX_VALUE })
  ]);
  comprobar(
    "acepta valores grandes finitos y rechaza desbordamientos individuales o acumulados",
    reporteExtremos.indicadores.ventas === 2 &&
      reporteExtremos.indicadores.ingresos === Number.MAX_VALUE
  );

  const reporteNulosFaltantes = generarReporte([
    null,
    Object.assign({}, ventaBase, { id: 8, precioUnitario: undefined }),
    { id: 9, ciudad: "Cali", producto: "Filtrado", cantidad: 1, precioUnitario: 100 }
  ]);
  comprobar("ignora registros null o con campos faltantes", reporteNulosFaltantes.indicadores.ventas === 0);

  const reporteVacios = generarReporte([
    Object.assign({}, ventaBase, { id: 10, ciudad: " " }),
    Object.assign({}, ventaBase, { id: 11, producto: "" }),
    Object.assign({}, ventaBase, { id: 12, fecha: "2026-02-30" })
  ]);
  comprobar("rechaza textos vacíos y fechas inválidas", reporteVacios.indicadores.ventas === 0);

  console.log("\nPruebas de casos borde: " + pruebasCorrectas + "/" + totalPruebas);
  if (pruebasCorrectas !== totalPruebas) {
    process.exitCode = 1;
  }
}

if (require.main === module) {
  imprimirReporte(generarReporte(ventas));
  console.log("\n=== Pruebas de casos borde ===");
  probarCasosBorde();
}

module.exports = { generarReporte, ventaValida };
