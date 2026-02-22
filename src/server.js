const express = require('express')
const { logger } = require('./utils/logger')
const authController = require('./controllers/authController')
const identityController = require('./controllers/identityController')
const geoController = require('./controllers/geoController')
const textController = require('./controllers/textController')
const securityController = require('./controllers/securityController')
const userController = require('./controllers/userController')

const app = express()
app.use((req, res, next) => {
  const reqId = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2,8)
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  res.setHeader('X-Request-Id', reqId)
  const started = Date.now()
  res.on('finish', () => {
    const duration = Date.now() - started
    try { logger('info', 'Respuesta', { id: reqId, status: res.statusCode, duration }) } catch {}
  })
  try { logger('info', 'Solicitud', { id: reqId, method: req.method, url: req.url, ct: req.headers['content-type'], cl: req.headers['content-length'] }) } catch {}
  if (req.method === 'OPTIONS') return res.status(204).end()
  next()
})
app.use(express.json())

app.post('/auth/login', authController.login)

app.get('/geo/localizar-ip', geoController.locateIp)
app.post('/geo/validar-ip', geoController.validateIp)

app.post('/identity/numero-letras', identityController.numberToLetters)
app.post('/identity/verificar-cedula', identityController.verifyId)
app.post('/identity/calcular-edad', identityController.calcAge)
app.post('/identity/genero', identityController.gender)

app.post('/text/normalizar-texto', textController.normalize)
app.post('/text/limpiar-caracteres', textController.clean)

app.post('/security/evaluar-password', securityController.evaluate)

app.post('/user/create-user', userController.create)
app.post('/user/créate-user', userController.create)

app.use((err, req, res, next) => {
  logger('error', 'Unhandled error', { message: err && err.message })
  res.status(500).json({ esError: true, data: null, mensaje: 'Error interno' })
})

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000
app.listen(PORT, () => {
  logger('info', 'Servidor iniciado', { port: PORT })
})
