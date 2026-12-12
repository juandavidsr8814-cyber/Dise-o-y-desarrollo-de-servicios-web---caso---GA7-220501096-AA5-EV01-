/** 
 * server.js 
 * punto de entrada: carga el .env, conecta a MongoDB y arranca Express.
 */

//Ajuste de entorno: usamos DNS públicos (Google y Cloudflare) porque la red
// local no lograba resolver la dirección SRV del clúster de MongoDB Atlas.
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();

const app = require("./src/app");
const conectarBaseDeDatos = require("./src/config/database");

const PUERTO = process.env.PORT || 4000;

async function iniciarServidor() {
    await conectarBaseDeDatos();

    app.listen(PUERTO, () => {
        console.log("Servidor escuchando en http://localhost:" + PUERTO);
    });
}

iniciarServidor();
