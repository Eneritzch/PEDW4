const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

// Crea el token firmado con el id del usuario. Caduca en 1 dia.
function generarToken(usuarioId) {
  return jwt.sign({ id: usuarioId }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });
}

// POST /api/auth/login
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ mensaje: 'Email y contraseña son obligatorios' });
    }

    // Buscamos el usuario por email.
    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(401).json({ mensaje: 'Credenciales inválidas' });
    }

    // Comparamos la contraseña enviada con la cifrada en la base.
    const passwordCorrecta = await usuario.compararPassword(password);
    if (!passwordCorrecta) {
      return res.status(401).json({ mensaje: 'Credenciales inválidas' });
    }

    // Todo correcto: generamos y devolvemos el token.
    const token = generarToken(usuario._id);
    res.status(200).json({
      mensaje: 'Login correcto',
      token,
      usuario: { id: usuario._id, nombre: usuario.nombre, email: usuario.email },
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error del servidor', error: error.message });
  }
}

// GET /api/auth/perfil  (ruta protegida)
// req.usuario lo inyecta el middleware verificarToken.
async function perfil(req, res) {
  res.status(200).json({ usuario: req.usuario });
}

// GET /api/auth/google/callback
// Passport ya verifico al usuario y lo dejo en req.user.
function googleCallback(req, res) {
  const token = generarToken(req.user._id);

  // Si hay un Front-End configurado, lo mandamos alli con el token.
  if (process.env.FRONTEND_URL) {
    return res.redirect(`${process.env.FRONTEND_URL}/?token=${token}`);
  }

  // Sin Front-End (probando en local), mostramos el token en el navegador.
  res.status(200).json({ mensaje: 'Login con Google correcto', token });
}

module.exports = { login, perfil, googleCallback };
