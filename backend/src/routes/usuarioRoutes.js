// ============================================================
//  RUTAS DE USUARIOS
// ============================================================
// Una "ruta" une una URL + un método HTTP con la función que debe ejecutarse.
// Es como el mapa de puertas: "si tocan ESTA puerta con ESTE método,
// llama a ESTA persona (controlador)".

const express = require('express');
const router = express.Router();

const {
  crearUsuario,
  obtenerUsuarios,
  obtenerUsuarioPorId,
  actualizarUsuario,
  eliminarUsuario,
} = require('../controllers/usuarioController');
const verificarToken = require('../middleware/auth');

router.post('/', crearUsuario);
router.get('/', obtenerUsuarios);
router.get('/:id', obtenerUsuarioPorId);

// Rutas protegidas: requieren token valido.
router.put('/:id', verificarToken, actualizarUsuario);
router.delete('/:id', verificarToken, eliminarUsuario);

module.exports = router;
