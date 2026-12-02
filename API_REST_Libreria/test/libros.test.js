const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../src/app");
const db = require("../src/data/libros");

test.beforeEach(() => db.reiniciar());

test("GET /api/libros devuelve el catálogo y estado 200", async () => {
  const res = await request(app).get("/api/libros");
  assert.equal(res.status, 200);
  assert.equal(res.body.total, 3);
  assert.ok(Array.isArray(res.body.datos));
});

test("GET /api/libros/:id devuelve un libro existente", async () => {
  const res = await request(app).get("/api/libros/1");
  assert.equal(res.status, 200);
  assert.equal(res.body.titulo, "Cien años de soledad");
});

test("GET /api/libros/:id devuelve 404 si no existe", async () => {
  const res = await request(app).get("/api/libros/999");
  assert.equal(res.status, 404);
});

test("POST /api/libros crea un libro y devuelve 201", async () => {
  const libro = { titulo: "Pedro Páramo", autor: "Juan Rulfo", genero: "Novela", editorial: "Fondo de Cultura Económica", anio: 1955, precio: 150, existencias: 5 };
  const res = await request(app).post("/api/libros").send(libro);
  assert.equal(res.status, 201);
  assert.equal(res.body.datos.titulo, libro.titulo);
  assert.ok(res.body.datos.id);
});

test("POST /api/libros devuelve 400 si faltan campos", async () => {
  const res = await request(app).post("/api/libros").send({ titulo: "Libro incompleto" });
  assert.equal(res.status, 400);
  assert.ok(res.body.detalles.length > 0);
});

test("PUT /api/libros/:id actualiza un libro", async () => {
  const libro = { titulo: "1984 - edición nueva", autor: "George Orwell", genero: "Distopía", editorial: "Debolsillo", anio: 1949, precio: 230, existencias: 10 };
  const res = await request(app).put("/api/libros/3").send(libro);
  assert.equal(res.status, 200);
  assert.equal(res.body.datos.titulo, libro.titulo);
});

test("DELETE /api/libros/:id elimina un libro", async () => {
  const res = await request(app).delete("/api/libros/2");
  assert.equal(res.status, 200);
  const consulta = await request(app).get("/api/libros/2");
  assert.equal(consulta.status, 404);
});

test("Una ruta inexistente devuelve 404", async () => {
  const res = await request(app).get("/ruta-que-no-existe");
  assert.equal(res.status, 404);
});
