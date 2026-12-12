/**
 * authController.js 
 * 
 * Lógica del servicio web de autenticación: 
 * - registrar: crea una nueva cuenta 
 * - iniciarSesion: verifica las credenciales 
 * Las constraseñas se guardan siempre cifradas con bcrypt.
 *
 */

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Usuario = require("../models/Usuario");

//Costo del cifrado: más rondas = más seguro, pero más lento
const RONDAS_SAL = 10;

// Correo válido: algo@dominio.ext
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Contraseña segura: mínimo 8 caracteres, con mayúscula, minúscula y número
const REGEX_CONTRASENA = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

/**
 * Quita la contraseña antes de devolver el usaurio al cliente, para que no se filtre.
 */
function serializarUsuario(usuario) {
    return {
        id: usuario._id,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol,
    };
}   
/**
 * Genera un token JWT firmado con los datos básciso del usuario. 
 * El servidor lo entrega al iniciar sesión y el cliente lo envía 
 * después para demostrar quién es.
 */
function generarToken(usuario) {
    return jwt.sign(
        { id: usuario._id, correo: usuario.correo, rol: usuario.rol },
            process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRA || "2h" }
    );
}

/**
 * POST /api/auth/registro 
 * Crea un usuario nuevo si los datos son validos y el correo no existe.
 */
async function registrar(req, res) {
    try {
        const { nombre, correo, contrasena, rol } = req.body;
    
        // 1. validaciones de los datos 
        if (!nombre || !correo || !contrasena) {
         return res.status(400).json({ 
            ok: false,
            mensaje: "Nombre, correo y contraseña son obligatorios",
          });
        }

        if (!REGEX_CORREO.test(correo.trim ())) {
            return res.status(400).json({ 
                ok: false,
                mensaje: "El correo no tiene un formato válido",
            });
        }

        if (!REGEX_CONTRASENA.test(contrasena)) {
             return res.status(400).json({
                ok: false,
                mensaje: "La contraseña debe tener mínimo 8 caracteres, una mayúscula, una minúscula y un número.",
            });
        }
        
        // 2. ¿El correo ya está registrado?
        const correoNormalizado = correo.toLowerCase().trim();
        const yaExiste = await Usuario.findOne({ correo: correoNormalizado });

        if (yaExiste) {
            return res.status(409).json({
                ok: false,
                mensaje: "Ya existe una cuenta registrada con este correo",
            });
        }

        // 3. Cifrar la contraseña y guardar 
        const contrasenaCifrada = await bcrypt.hash(contrasena, RONDAS_SAL);

        const nuevoUsuario = await Usuario.create({
            nombre: nombre.trim(),
            correo: correoNormalizado,
            contrasena: contrasenaCifrada,
           // Solo se permite cliente o anfitrión; cualquier otra cosa será cliente
            rol: rol === "anfitrion" ? "anfitrion" : "cliente",
        });

        return res.status(201).json({
            ok: true,
            mensaje: "Cuenta creada correctamente. Ahora puedes iniciar sesión",
            usuario: serializarUsuario(nuevoUsuario),
        });
    }   catch (error) {
        console.error("Error en registrar:", error.message);
        return res.status(500).json({
            ok: false,
            mensaje: "Ocurrió un error al crear la cuenta. Intenta de nuevo.",
        });
    }   
}

/**
 * POST /api/auth/LOGIN
 * Verifica correo y contraseña. Si son correctos responde
 * "Autenticación satisfactoria" y entrega un token; si no, 
 * "Error en la autenticación".
 */
async function iniciarSesion(req, res) {
    try {
        const { correo, contrasena } = req.body;

        // 1. Validar que lleguen los datos 
      if (!correo || !contrasena) {
            return res.status(400).json({
                ok: false,
                mensaje: "Correo y contraseña son obligatorios",
            });
        }

        // 2. Buscar al usuario por correo 
        const usuario = await Usuario.findOne({ correo: correo.toLowerCase().trim() });

        // Mismo mensaje si el correo no existe o la clave falla, 
        // para no revelar qué correos están registrados
        if (!usuario) {
            return res.status(401).json({
                ok: false,
                mensaje: "Error en la autenticación: correo o contraseña incorrectos.",
            });
        }

        // 3. Comparar la constraseña con el hash guardado  
        const coincide = await bcrypt.compare(contrasena, usuario.contrasena);

        if (!coincide) {
            return res.status(401).json({
                ok: false,
                mensaje: "Error en la autenticación: correo o contraseña incorrectos.",
            });
        }

        // 4. Todo bien: respondamos con el token
        return res.status(200).json({
            ok: true,
            mensaje: "Autenticación satisfactoria. Bienvenido, " + usuario.nombre + ".",
            usuario : serializarUsuario(usuario),
            token: generarToken(usuario),
        });
    } catch (error) {
        console.error("Error en iniciarSesion:", error.message);
        return res.status(500).json({
            ok: false,
            mensaje: "Ocurrió un error al iniciar sesión. Intenta de nuevo.",
        });
    }
}

module.exports = { registrar, iniciarSesion };