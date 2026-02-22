# Dependencias y Requerimientos

## Entorno
- Node.js >= 18 (verificado con v22.17.1)
- npm >= 9

## Librerías NPM
- express ^4.18.2
- nodemailer ^6.9.8

## Servicios Externos
- Genderize: https://api.genderize.io/ (GET) para inferir género por nombre
- IPWho.is: https://ipwho.is/<ip> (GET) para información de IP

## Variables de Entorno
- PORT: Puerto del servidor (por defecto 3000)
- SMTP_HOST: Host SMTP (p.ej. smtp-relay.brevo.com)
- SMTP_PORT: Puerto SMTP (p.ej. 587)
- SMTP_USER: Usuario o remitente
- SMTP_PASS: Clave/API para autenticación SMTP

## Instalación y Ejecución
- Instalar dependencias: `npm install`
- Iniciar servidor: `npm start`

## Estructura Relevante
- Servidor y rutas: `src/server.js`
- Controladores: `src/controllers/*`
- Servicios: `src/services/*`
- Configuración: `src/config/config.js`
- Utilidades y envoltorio de respuesta: `src/utils/*`
- Logs: `logs/app.log`

## Buenas Prácticas
- No subir credenciales ni `.env` al repositorio
- `node_modules/` y `logs/` están ignorados en `.gitignore`
- Respuestas unificadas: `{ esError, data, mensaje }`
