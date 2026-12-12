/**
 * Usuario.js
 * 
 * Modelo de Mongoose para los usuarios de GranReserva.
 * Cliente y anfitrión son el mismo modelo, y se distinguen con el campo "rol".
 */

const mongoose = require('mongoose');

//Esquema: define los campos que tendrá cada usuario 
const esquemaUsuario = new mongoose.Schema(
    {
        // Nombre de la persona (obligatorio, sin espacios sobrantes)
        nombre: { 
            type: String, 
            required: [true, "El nombre es obligatorio"],
            trim: true,
    },

    // Correo; es el "usuario" para iniciar sesión. No se puede repetir
    correo: {
        type: String,
        required: [true, "El correo es obligatorio"],
        unique: true,
        lowercase: true,
        trim: true, 
    },

    //Contraseña: aquí se guarda ya cifrada (hash), nunca en texto normal
    contrasena: {
        type: String,
        required: [true, "La contraseña es obligatoria"],
    },  

    //Rol: solo puede ser cliente o anfitrión 
    rol: {
        type: String,
        enum: ["cliente", "anfitrion"],
        default: "cliente",
    },  
},
  {
    // Mongoose agrega solo las fechas creaedAt y updatedAt 
    timestamps: true,
  }
);

module.exports = mongoose.model("Usuario", esquemaUsuario);
