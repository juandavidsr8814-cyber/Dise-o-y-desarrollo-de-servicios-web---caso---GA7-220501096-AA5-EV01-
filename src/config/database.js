/**
 * database.js 
 * 
 * Conexión a la base de datos MongoDB (Atlas) con Mongoose.
 * 
 */

const mongoose = require('mongoose'); 

//Función que se conecta a MongoDB usando la URI guardada en el .env 
async function conectarBaseDeDatos() {
    const uri = process.env.MONGO_URI;

    // si la variable no existe, avisamos y paramos el servidor
    if (!uri) {
        console.error("No se encontró MONGO_URI. Revisa tu archivo .env");
        process.exit(1);
    }

    try {
        await mongoose.connect(uri);
        console.log("MongoDB conectado exitosamente");
   }  catch (error) { 
        console.error("Error al conectar a MongoDB:", error.message);
        process.exit(1);
    }
}

module.exports = conectarBaseDeDatos;
