/**
 * app,js
 * 
 * Configura la aplicación Express: middlewares y rutas. 
 * No arranca el ervidor (eso lo hace server.js).
 * 
 */

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");

const app = express();

// Permite que el frontend (otra dirección) hable con este servidor
app.use(
    cors({
       origin: process.env.FRONTEND_ORIGIN || "http://127.0.0.1:5500",
})
);

//  Permite leer el cuerpo de las peticiones en formato JSON
app.use(express.json());

// Ruta de salud: sirve para comprobar que el servidor está vivo
app.get("/api/salud", (req, res) => {
    res.json({ ok: true, mensaje: "El servidor está funcionando." });
});

//Rutas de autenticación: /api/auth/registro y /api/auth/login
app.use("/api/auth", authRoutes);

// Si ninguna coincide, respondemos 404 en JSON
app.use((req, res) => {
    res.status(404).json({ ok: false, mensaje: "Ruta no encontrada: " + req.originalUrl });
});

module.exports = app;
