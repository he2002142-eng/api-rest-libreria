const express = require("express");
const router = express.Router();
const db = require("../data/libros");
const { validarLibro, seleccionarCampos } = require("../utils/validarLibro");

/**
 * @openapi
 * components:
 *   schemas:
 *     Libro:
 *       type: object
 *       required: [id, titulo, autor, genero, editorial, anio, precio, existencias]
 *       properties:
 *         id: { type: integer, example: 1 }
 *         titulo: { type: string, example: "Cien años de soledad" }
 *         autor: { type: string, example: "Gabriel García Márquez" }
 *         genero: { type: string, example: "Realismo mágico" }
 *         editorial: { type: string, example: "Sudamericana" }
 *         anio: { type: integer, example: 1967 }
 *         precio: { type: number, format: float, example: 289.9 }
 *         existencias: { type: integer, example: 12 }
 *     LibroEntrada:
 *       type: object
 *       required: [titulo, autor, genero, editorial, anio, precio, existencias]
 *       properties:
 *         titulo: { type: string }
 *         autor: { type: string }
 *         genero: { type: string }
 *         editorial: { type: string }
 *         anio: { type: integer }
 *         precio: { type: number, format: float }
 *         existencias: { type: integer }
 *     Error:
 *       type: object
 *       properties:
 *         mensaje: { type: string }
 *         detalles:
 *           type: array
 *           items: { type: string }
 */

/**
 * @openapi
 * /api/libros:
 *   get:
 *     summary: Obtener todos los libros
 *     tags: [Libros]
 *     responses:
 *       200:
 *         description: Lista de libros.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total: { type: integer }
 *                 datos: { type: array, items: { $ref: '#/components/schemas/Libro' } }
 *       500:
 *         description: Error interno del servidor.
 */
router.get("/", (req, res) => {
  try {
    const datos = db.obtenerTodos();
    res.status(200).json({ total: datos.length, datos });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
});

/**
 * @openapi
 * /api/libros/{id}:
 *   get:
 *     summary: Obtener un libro por ID
 *     tags: [Libros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *         description: Identificador del libro.
 *     responses:
 *       200:
 *         description: Libro encontrado.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Libro' }
 *       400: { description: ID inválido. }
 *       404: { description: Libro no encontrado. }
 *       500: { description: Error interno del servidor. }
 */
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ mensaje: "El ID debe ser un entero positivo." });
  try {
    const libro = db.obtenerPorId(id);
    if (!libro) return res.status(404).json({ mensaje: "No se encontró el libro solicitado." });
    res.status(200).json(libro);
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
});

/**
 * @openapi
 * /api/libros:
 *   post:
 *     summary: Registrar un libro
 *     tags: [Libros]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/LibroEntrada' }
 *     responses:
 *       201:
 *         description: Libro creado.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Libro' }
 *       400:
 *         description: Datos inválidos.
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       500: { description: Error interno del servidor. }
 */
router.post("/", (req, res) => {
  const errores = validarLibro(req.body);
  if (errores.length) return res.status(400).json({ mensaje: "No fue posible registrar el libro.", detalles: errores });
  try {
    const nuevo = db.crear(seleccionarCampos(req.body));
    res.status(201).location(`/api/libros/${nuevo.id}`).json({ mensaje: "Libro registrado correctamente.", datos: nuevo });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
});

/**
 * @openapi
 * /api/libros/{id}:
 *   put:
 *     summary: Actualizar todos los datos de un libro
 *     tags: [Libros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/LibroEntrada' }
 *     responses:
 *       200: { description: Libro actualizado. }
 *       400: { description: ID o datos inválidos. }
 *       404: { description: Libro no encontrado. }
 *       500: { description: Error interno del servidor. }
 */
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ mensaje: "El ID debe ser un entero positivo." });
  const errores = validarLibro(req.body);
  if (errores.length) return res.status(400).json({ mensaje: "No fue posible actualizar el libro.", detalles: errores });
  try {
    const actualizado = db.actualizar(id, seleccionarCampos(req.body));
    if (!actualizado) return res.status(404).json({ mensaje: "No se encontró el libro solicitado." });
    res.status(200).json({ mensaje: "Libro actualizado correctamente.", datos: actualizado });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
});

/**
 * @openapi
 * /api/libros/{id}:
 *   delete:
 *     summary: Eliminar un libro
 *     tags: [Libros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Libro eliminado.
 *       400: { description: ID inválido. }
 *       404: { description: Libro no encontrado. }
 *       500: { description: Error interno del servidor. }
 */
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ mensaje: "El ID debe ser un entero positivo." });
  try {
    const eliminado = db.eliminar(id);
    if (!eliminado) return res.status(404).json({ mensaje: "No se encontró el libro solicitado." });
    res.status(200).json({ mensaje: "Libro eliminado correctamente.", datos: eliminado });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno del servidor." });
  }
});

module.exports = router;
