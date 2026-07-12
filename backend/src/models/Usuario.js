const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      // Obligatoria solo si el usuario NO viene de Google.
      type: String,
      required: [
        function () {
          return !this.googleId;
        },
        'La contraseña es obligatoria',
      ],
      minlength: [6, 'La contraseña debe tener al menos 6 caracteres'],
    },
    googleId: {
      type: String,
    },
    edad: {
      type: Number,
      min: [0, 'La edad no puede ser negativa'],
    },
  },
  { timestamps: true }
);

// Antes de guardar, si la contraseña cambió, la ciframos.
usuarioSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compara una contraseña en texto plano con la cifrada guardada.
usuarioSchema.methods.compararPassword = function (passwordPlano) {
  return bcrypt.compare(passwordPlano, this.password);
};

module.exports = mongoose.model('Usuario', usuarioSchema);
