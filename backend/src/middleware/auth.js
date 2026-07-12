const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

// Un middleware es una funcion que se ejecuta ANTES del controlador.
// Aqui revisamos que la peticion traiga un token valido; si no, la cortamos.
async function verificarToken(req, res, next) {
  try {
    // El token llega en la cabecera:  Authorization: Bearer <token>
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ mensaje: 'No hay token, acceso denegado' });
    }

    const token = authHeader.split(' ')[1];

    // jwt.verify comprueba la firma con JWT_SECRET. Si esta manipulado
    // o caducado, lanza error y caemos al catch.
    const decodificado = jwt.verify(token, process.env.JWT_SECRET);

    // Buscamos el usuario del token y lo dejamos disponible en req.usuario.
    const usuario = await Usuario.findById(decodificado.id).select('-password');
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Token inválido' });
    }

    req.usuario = usuario;

    // next() = "todo bien, deja pasar al siguiente paso (el controlador)".
    next();
  } catch (error) {
    res.status(401).json({ mensaje: 'Token inválido o expirado' });
  }
}

module.exports = verificarToken;
