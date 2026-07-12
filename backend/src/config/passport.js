const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const Usuario = require('../models/Usuario');

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    // Esta funcion se ejecuta cuando Google ya verifico al usuario.
    // "profile" trae los datos que nos manda Google (nombre, email, id).
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;

        // Buscamos si ya existe por googleId; si no, por email.
        let usuario = await Usuario.findOne({ googleId: profile.id });

        if (!usuario) {
          usuario = await Usuario.findOne({ email });

          if (usuario) {
            // Existia con email/contraseña: le enlazamos su googleId.
            usuario.googleId = profile.id;
            await usuario.save();
          } else {
            // Usuario totalmente nuevo: lo creamos sin contraseña.
            usuario = await Usuario.create({
              googleId: profile.id,
              nombre: profile.displayName,
              email,
            });
          }
        }

        done(null, usuario);
      } catch (error) {
        done(error, null);
      }
    }
  )
);

module.exports = passport;
