# GranReserva: servicio web de registro e inicio de sesión 

Evidencia **GA7-220501096-AA5-EV01**  · Diseño y desarrollo de servicio web (caso)
Programa: Análisis y Desarrollo de Software (SENA) · Ficha 3336047
Aprendiz: Juan David Sandoval 

## ¿Qué hace?

Es un servicio web (API REST) con dos funciones: 

- **Registro:** recibe nombre, correo, contraseña y rol, valida los datos y crea la cuenta.
- **Inicio de sesión:** recibe correo y contraseña. Si son correctos responde 
*"Autenticación satisfactoria"* y entrega un token; sí no, responde 
*"Error en la autenticación"*.

## Tecnologías 

Node.js, Express, MongoDB Atlas (Mongoose), bcryptjs (cifrado de contraseñas),
jsonwebtoken (token de sesión, cors y dotenv. Las páginas de prueba usan HTML, CSS y JavaScript.

## Cómo ejecutarlo 

1. Instala Node.js 20 o superior.
2. En la carpeta del proyecto: "npm install"
3. Copia ".env.example" como ".env" y completa tus valores:
   - "MONGO_URI": la cadena de conexión de tu clúster de MongoDB Atlas.
   - "JWT_SECRET": una clave larga y aleatoria.
4. Inicia el servidor: "npm run dev" (o "npm start").
5. Abre "frontend/registro.html" con Live Server, usando la dirección "http://127.0.0.1:5500".

> Nota: en "server.js" se configuran DNS públicos (Google y Cloudflare) porque la red local
> no resolvía la dirección del clúster de Atlas. Si tu red no tiene ese problema, puedes quitar esas dos líneas.

## Endpoints 
| Método | Ruta               | Descripción                           |
|--------|--------------------|---------------------------------------|
| GET    | /api/salud         | Comprueba que el servidor está activo |
| POST   | /api/auth/registro | Crea una cuenta nueva                 |
| POST   | /api/auth/login    | Inicia sesión                         |

## Registro: ejemplo 

```json 
{ "nombre": " Jose Rodríguez", "correo": "jose@correo.com", "contrasena": "Hola1234", "rol": "cliente" }
```

## Login: ejemplo 

```json
{ "correo": "jose@correo.com", "contrasena": "Hola1234" }
```

## Validaciones 
| Caso                        | Código | Mensaje                                            |
|-----------------------------|--------|----------------------------------------------------|
| Faltan datos                | 400    | Nombre, correo y contraseña son obligatorios       |
| Correo con formato inválido | 400    | El correo no tiene un formato válido               |
| Contraseña débil            | 400    | Mínimo 8 caracteres, mayúscula, minúscula y número |
| Correo ya registrado        | 409    | Ya existe una cuenta registrada con este correo    |
| Registro correcto           | 201    | Cuenta creada correctamente                        |
| Login correcto              | 200    | Autenticación satisfactoria                        |
| Correo o clave incorrectos  | 401    | Error en la autenticación                          |

## Estructura 

```
src/config       conexión a MongoDB
src/models       modelo Usuario
src/controllers  lógica de registro y login
src/routes       rutas del servicio
src/app.js       configuración de Express
server.js        punto de entrada
frontend/        páginas de prueba
```

## Repositorio 

https://github.com/juandavidsr8814-cyber/Dise-o-y-desarrollo-de-servicios-web---caso---GA7-220501096-AA5-EV01-
