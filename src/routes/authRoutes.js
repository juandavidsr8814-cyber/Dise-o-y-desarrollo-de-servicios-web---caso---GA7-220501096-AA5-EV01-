/**
 * authRoutes.js
 * 
 * Rutas del servicio de autenticación. En app.js se montan 
 * bajo el prefijo /api/auth
 * 
 */

const express = require("express");
const { registrar, iniciarSesion } = require("../controllers/authController");

const router = express.Router ();

// POST /api/auth/registro -> crea una cuenta nueva
router.post("/registro", registrar);

// POST /api/auth/login -> inicia sesión 
router.post("/login", iniciarSesion);

module.exports = router;
