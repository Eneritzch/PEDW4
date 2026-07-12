// ============================================================
//  PUNTO DE ENTRADA — aquí ARRANCA todo
// ============================================================
// Este es el archivo que se ejecuta con "npm run dev" o "npm start".
// Su trabajo: cargar secretos, conectar la base de datos y encender el servidor.

// 1) Cargar las variables del archivo .env hacia process.env.
//    Debe ir ARRIBA DEL TODO para que el resto ya tenga acceso a los secretos.
require('dotenv').config();

const app = require('./src/app');
const conectarDB = require('./src/config/db');

// Puerto: usa el del .env; si no existe, usa 3000 por defecto.
const PORT = process.env.PORT || 3000;

// 2) Conectar a MongoDB y, SOLO SI se logra, encender el servidor.
conectarDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
  });
});
