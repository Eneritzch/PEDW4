const express = require('express');
const router = express.Router();
const passport = require('passport');

const { login, perfil, googleCallback } = require('../controllers/authController');
const verificarToken = require('../middleware/auth');

router.post('/login', login);

// Ruta protegida: solo pasa si verificarToken deja continuar.
router.get('/perfil', verificarToken, perfil);

// Paso 1: manda al usuario a Google a iniciar sesion.
router.get(
  '/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

// Paso 2: Google regresa aqui. Si todo bien, entra a googleCallback.
router.get(
  '/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: '/' }),
  googleCallback
);

module.exports = router;
