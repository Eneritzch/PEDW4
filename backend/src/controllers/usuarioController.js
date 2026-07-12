// ============================================================
//  CONTROLADOR DE USUARIOS  (la lógica del CRUD)
// ============================================================
// Un "controlador" es una función que se ejecuta cuando llega una
// petición a una ruta. Recibe:
//   req  = la PETICIÓN (lo que envía el cliente: datos, params...)
//   res  = la RESPUESTA (lo que devolvemos al cliente)
//
// CRUD = Create, Read, Update, Delete (Crear, Leer, Actualizar, Borrar)
// Son las 4 operaciones básicas sobre cualquier dato.

const Usuario = require('../models/Usuario');

// -------- CREATE: crear un usuario nuevo --------
// Método HTTP: POST /api/usuarios
async function crearUsuario(req, res) {
  try {
    // req.body es el JSON que envía el cliente (nombre, email, password...).
    // Usuario.create construye el documento Y lo guarda en MongoDB.
    const nuevoUsuario = await Usuario.create(req.body);

    // 201 = "Created". Devolvemos el usuario creado SIN la contraseña.
    const { password, ...usuarioSinPassword } = nuevoUsuario.toObject();
    res.status(201).json(usuarioSinPassword);
  } catch (error) {
    // Si falla una validación (email repetido, falta un campo...) caemos aquí.
    // 400 = "Bad Request" (el cliente envió algo inválido).
    res.status(400).json({ mensaje: 'No se pudo crear el usuario', error: error.message });
  }
}

// -------- READ (todos): listar todos los usuarios --------
// Método HTTP: GET /api/usuarios
async function obtenerUsuarios(req, res) {
  try {
    // .find() sin filtro devuelve TODOS. .select('-password') oculta la clave.
    const usuarios = await Usuario.find().select('-password');
    res.status(200).json(usuarios); // 200 = "OK"
  } catch (error) {
    res.status(500).json({ mensaje: 'Error del servidor', error: error.message });
  }
}

// -------- READ (uno): obtener un usuario por su ID --------
// Método HTTP: GET /api/usuarios/:id
async function obtenerUsuarioPorId(req, res) {
  try {
    // req.params.id es la parte ":id" de la URL (ej: /api/usuarios/123).
    const usuario = await Usuario.findById(req.params.id).select('-password');

    // Si no existe, devolvemos 404 = "Not Found".
    if (!usuario) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }
    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error del servidor', error: error.message });
  }
}

// -------- UPDATE: actualizar un usuario por su ID --------
// Método HTTP: PUT /api/usuarios/:id
async function actualizarUsuario(req, res) {
  try {
    // findByIdAndUpdate: busca por id y aplica los cambios de req.body.
    // { new: true } => devuelve el usuario YA actualizado (no el viejo).
    // { runValidators: true } => vuelve a aplicar las reglas del esquema.
    const usuarioActualizado = await Usuario.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password');

    if (!usuarioActualizado) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }
    res.status(200).json(usuarioActualizado);
  } catch (error) {
    res.status(400).json({ mensaje: 'No se pudo actualizar', error: error.message });
  }
}

// -------- DELETE: borrar un usuario por su ID --------
// Método HTTP: DELETE /api/usuarios/:id
async function eliminarUsuario(req, res) {
  try {
    const usuarioEliminado = await Usuario.findByIdAndDelete(req.params.id);

    if (!usuarioEliminado) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }
    res.status(200).json({ mensaje: 'Usuario eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error del servidor', error: error.message });
  }
}

// Exportamos todas las funciones para usarlas en las rutas.
module.exports = {
  crearUsuario,
  obtenerUsuarios,
  obtenerUsuarioPorId,
  actualizarUsuario,
  eliminarUsuario,
};
