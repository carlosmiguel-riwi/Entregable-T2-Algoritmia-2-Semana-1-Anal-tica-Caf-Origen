const ventas = [
  { id: 1, ciudad: "Bogota", producto: "Espresso", cantidad: 12, precioUnitario: 18000, fecha: "2026-03-01" },
  { id: 2, ciudad: "Medellin", producto: "Filtrado", cantidad: 8, precioUnitario: 22000, fecha: "2026-03-01" },
  { id: 3, ciudad: "Cali", producto: "Espresso", cantidad: 10, precioUnitario: 18000, fecha: "2026-03-02" },
  { id: 4, ciudad: "Bogota", producto: "Geisha", cantidad: 4, precioUnitario: 45000, fecha: "2026-03-02" },
  { id: 5, ciudad: "Medellin", producto: "Espresso", cantidad: 6, precioUnitario: 18000, fecha: "2026-03-03" },
  { id: 6, ciudad: "Cali", producto: "Filtrado", cantidad: 9, precioUnitario: 22000, fecha: "2026-03-03" },
  { id: 7, ciudad: "Bogota", producto: "Filtrado", cantidad: 7, precioUnitario: 22000, fecha: "2026-03-04" },
  { id: 8, ciudad: "Medellin", producto: "Geisha", cantidad: 3, precioUnitario: 45000, fecha: "2026-03-04" },
  { id: 9, ciudad: "Cali", producto: "Espresso", cantidad: 5, precioUnitario: 18000, fecha: "2026-03-05" },
  { id: 10, ciudad: "Bogota", producto: "Espresso", cantidad: 11, precioUnitario: 18000, fecha: "2026-03-05" }
];

// Casos borde comentados: se prueban por separado en reporte.js.
// { id: 11, ciudad: "", producto: "Espresso", cantidad: 1, precioUnitario: 18000, fecha: "2026-03-06" }
// { id: 12, ciudad: "Bogota", producto: "Espresso", cantidad: 0, precioUnitario: 18000, fecha: "2026-03-06" }
// { id: 13, ciudad: "Bogota", producto: "Espresso", cantidad: 1, precioUnitario: -1, fecha: "2026-03-06" }
// { id: 1, ciudad: "Cali", producto: "Geisha", cantidad: 2, precioUnitario: 45000, fecha: "2026-03-06" } // ID repetido
// null
// { id: 14, ciudad: "Cali", producto: "Filtrado", cantidad: 1, fecha: "2026-03-06" } // Falta precioUnitario

module.exports = { ventas };
