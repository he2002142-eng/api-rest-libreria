const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");
const librosRouter = require("./routes/libros");

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API REST - Librería",
      version: "1.0.0",
      description: "API para administrar el catálogo de libros de una librería mediante operaciones CRUD."
    },
    servers: [
      { url: process.env.RENDER_EXTERNAL_URL || "http://localhost:3000", description: process.env.RENDER_EXTERNAL_URL ? "Servidor de producción en Render" : "Servidor local" }
    ],
    tags: [{ name: "Libros", description: "Operaciones del catálogo de libros" }]
  },
  apis: ["./src/routes/*.js"]
});

app.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "API REST de Librería funcionando.",
    documentacion: "/api-docs",
    endpoints: "/api/libros"
  });
});
app.get("/openapi.json", (req, res) => res.json(swaggerSpec));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/libros", librosRouter);

app.use((req, res) => res.status(404).json({ mensaje: "La ruta solicitada no existe." }));

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ mensaje: "El JSON enviado no tiene un formato válido." });
  }
  console.error(err);
  res.status(500).json({ mensaje: "Error interno del servidor." });
});

module.exports = app;
