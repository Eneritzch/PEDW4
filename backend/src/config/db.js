// ============================================================
//  CONEXIÓN A LA BASE DE DATOS (MongoDB Atlas)
// ============================================================
// Aquí NO definimos datos, solo abrimos el "canal" de comunicación
// entre tu servidor Node y la base de datos en la nube.

const mongoose = require('mongoose');

// Exportamos una función asíncrona (async) porque conectarse a una
// base de datos en la nube TARDA: hay que "esperar" (await) a que responda.
async function conectarDB() {
  try {
    // process.env.MONGO_URI viene del archivo .env (gracias a dotenv).
    // mongoose.connect abre la conexión; await pausa hasta que se logra.
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Conectado a MongoDB Atlas');
  } catch (error) {
    // Si la contraseña o la URI están mal, caemos aquí.
    console.error('Error conectando a MongoDB:', error.message);
    // process.exit(1) apaga la app: no tiene sentido seguir sin base de datos.
    process.exit(1);
  }
}

module.exports = conectarDB;
