const CAMPOS = ["titulo", "autor", "genero", "editorial", "anio", "precio", "existencias"];

function validarLibro(datos) {
  const errores = [];
  if (!datos || typeof datos !== "object" || Array.isArray(datos)) {
    return ["El cuerpo de la solicitud debe ser un objeto JSON."];
  }

  for (const campo of CAMPOS) {
    if (datos[campo] === undefined || datos[campo] === null || datos[campo] === "") {
      errores.push(`El campo '${campo}' es obligatorio.`);
    }
  }

  for (const campo of ["titulo", "autor", "genero", "editorial"]) {
    if (datos[campo] !== undefined && (typeof datos[campo] !== "string" || !datos[campo].trim())) {
      errores.push(`El campo '${campo}' debe ser un texto no vacío.`);
    }
  }

  if (datos.anio !== undefined && (!Number.isInteger(datos.anio) || datos.anio < 0 || datos.anio > new Date().getFullYear())) {
    errores.push("El campo 'anio' debe ser un año válido.");
  }
  if (datos.precio !== undefined && (typeof datos.precio !== "number" || !Number.isFinite(datos.precio) || datos.precio < 0)) {
    errores.push("El campo 'precio' debe ser un número mayor o igual a cero.");
  }
  if (datos.existencias !== undefined && (!Number.isInteger(datos.existencias) || datos.existencias < 0)) {
    errores.push("El campo 'existencias' debe ser un entero mayor o igual a cero.");
  }

  const extras = Object.keys(datos).filter(campo => !CAMPOS.includes(campo) && campo !== "id");
  if (extras.length) errores.push(`Campos no permitidos: ${extras.join(", ")}.`);
  return errores;
}

function seleccionarCampos(datos) {
  return Object.fromEntries(CAMPOS.map(campo => [campo, typeof datos[campo] === "string" ? datos[campo].trim() : datos[campo]]));
}
module.exports = { validarLibro, seleccionarCampos };
