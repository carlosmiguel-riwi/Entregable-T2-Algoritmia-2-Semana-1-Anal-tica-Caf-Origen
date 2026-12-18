const { generarReporte } = require("../v0.1/reporte");
const { generarReporteOptimizado } = require("./reporte-optimizado");
const { crearVentas } = require("../v0.2/medir-operaciones");
const { ventas } = require("../v0.1/datos");

const tamanos = [10, 100, 500, 1000];

function sonIguales(reporteInicial, reporteOptimizado) {
  return JSON.stringify(reporteInicial) === JSON.stringify(reporteOptimizado);
}

function compararOperaciones(ventasDePrueba) {
  const contadorInicial = { operaciones: 0 };
  const contadorOptimizado = { operaciones: 0 };

  const reporteInicial = generarReporte(ventasDePrueba, contadorInicial);
  const reporteOptimizado = generarReporteOptimizado(ventasDePrueba, contadorOptimizado);
  const resultadosIguales = sonIguales(reporteInicial, reporteOptimizado);
  const mejoraPorcentual = contadorInicial.operaciones === 0
    ? 0
    : ((contadorInicial.operaciones - contadorOptimizado.operaciones) /
      contadorInicial.operaciones) * 100;

  return {
    operacionesInicial: contadorInicial.operaciones,
    operacionesOptimizadas: contadorOptimizado.operaciones,
    mejoraPorcentual: mejoraPorcentual,
    resultadosIguales: resultadosIguales
  };
}

function imprimirComparacion() {
  console.log("Comparación de operaciones: v0.1 vs v1.0");
  console.log("n\tv0.1\tv1.0\tMejora\tResultados iguales");

  let todasLasPruebasCoinciden = true;
  for (let i = 0; i < tamanos.length; i++) {
    const n = tamanos[i];
    const resultado = compararOperaciones(crearVentas(n));
    const estado = resultado.resultadosIguales ? "Sí" : "No";

    console.log(
      n + "\t" +
      resultado.operacionesInicial + "\t" +
      resultado.operacionesOptimizadas + "\t" +
      resultado.mejoraPorcentual.toFixed(2) + "%\t" +
      estado
    );

    if (!resultado.resultadosIguales) {
      todasLasPruebasCoinciden = false;
    }
  }

  const reporteInicial = generarReporte(ventas);
  const reporteOptimizado = generarReporteOptimizado(ventas);
  const datosRealesCoinciden = sonIguales(reporteInicial, reporteOptimizado);
  console.log("\nResultados con los datos del proyecto: " + (datosRealesCoinciden ? "iguales" : "distintos"));
  todasLasPruebasCoinciden = todasLasPruebasCoinciden && datosRealesCoinciden;

  if (!todasLasPruebasCoinciden) {
    process.exitCode = 1;
  }
}

if (require.main === module) {
  imprimirComparacion();
}

module.exports = { compararOperaciones, sonIguales };
