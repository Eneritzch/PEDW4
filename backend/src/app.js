const express = require('express');
const cors = require('cors');
const session = require('express-session');

const passport = require('./config/passport');
const usuarioRoutes = require('./routes/usuarioRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Sesion necesaria para el flujo de OAuth con Passport.
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'secreto_de_sesion',
    resave: false,
    saveUninitialized: false,
  })
);
app.use(passport.initialize());

app.get('/', (req, res) => {
  res.json({ mensaje: 'API de PEDW4 funcionando' });
});

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/auth', authRoutes);

module.exports = app;
