const { generarReporte } = require("../v0.1/reporte");

const tamanos = [10, 100, 500, 1000];
const ciudades = ["Bogota", "Medellin", "Cali"];
const productos = ["Espresso", "Filtrado", "Geisha"];

function crearVentas(cantidad) {
  const ventas = [];

  for (let i = 0; i < cantidad; i++) {
    ventas.push({
      id: i + 1,
      ciudad: ciudades[i % ciudades.length],
      producto: productos[i % productos.length],
      cantidad: (i % 12) + 1,
      precioUnitario: 15000 + (i % 4) * 5000,
      fecha: "2026-03-01"
    });
  }

  return ventas;
}

function medirOperaciones(ventas) {
  const contador = { operaciones: 0 };
  generarReporte(ventas, contador);
  return contador.operaciones;
}

function imprimirTabla() {
  console.log("Medición de operaciones de v0.1");
  console.log("n\tOperaciones");

  for (let i = 0; i < tamanos.length; i++) {
    const n = tamanos[i];
    const operaciones = medirOperaciones(crearVentas(n));
    console.log(n + "\t" + operaciones);
  }

  console.log("\nEl contador registra iteraciones de ciclos y comparaciones lineales.");
  console.log("No cuenta validaciones ni búsquedas de objetos de tiempo constante.");
}

if (require.main === module) {
  imprimirTabla();
}

module.exports = { crearVentas, medirOperaciones };
