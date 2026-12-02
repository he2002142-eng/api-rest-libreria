// Datos iniciales en memoria. Se reinician cuando el servidor vuelve a arrancar.
let libros = [
  { id: 1, titulo: "Cien años de soledad", autor: "Gabriel García Márquez", genero: "Realismo mágico", editorial: "Sudamericana", anio: 1967, precio: 289.90, existencias: 12 },
  { id: 2, titulo: "El principito", autor: "Antoine de Saint-Exupéry", genero: "Fábula", editorial: "Salamandra", anio: 1943, precio: 179.00, existencias: 20 },
  { id: 3, titulo: "1984", autor: "George Orwell", genero: "Ciencia ficción", editorial: "Debolsillo", anio: 1949, precio: 220.00, existencias: 8 }
];

function obtenerTodos() { return libros; }
function obtenerPorId(id) { return libros.find(libro => libro.id === id); }
function crear(datos) {
  const nuevo = { id: libros.length ? Math.max(...libros.map(l => l.id)) + 1 : 1, ...datos };
  libros.push(nuevo);
  return nuevo;
}
function actualizar(id, datos) {
  const indice = libros.findIndex(libro => libro.id === id);
  if (indice === -1) return null;
  libros[indice] = { id, ...datos };
  return libros[indice];
}
function eliminar(id) {
  const indice = libros.findIndex(libro => libro.id === id);
  if (indice === -1) return null;
  return libros.splice(indice, 1)[0];
}
function reiniciar() {
  libros = [
    { id: 1, titulo: "Cien años de soledad", autor: "Gabriel García Márquez", genero: "Realismo mágico", editorial: "Sudamericana", anio: 1967, precio: 289.90, existencias: 12 },
    { id: 2, titulo: "El principito", autor: "Antoine de Saint-Exupéry", genero: "Fábula", editorial: "Salamandra", anio: 1943, precio: 179.00, existencias: 20 },
    { id: 3, titulo: "1984", autor: "George Orwell", genero: "Ciencia ficción", editorial: "Debolsillo", anio: 1949, precio: 220.00, existencias: 8 }
  ];
}
module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar, reiniciar };
