const url = require('url')
const { sendJson } = require('./utils/response')
const { readJsonBody } = require('./utils/body')
const authController = require('./controllers/authController')
const identityController = require('./controllers/identityController')
const geoController = require('./controllers/geoController')
const textController = require('./controllers/textController')
const securityController = require('./controllers/securityController')
const userController = require('./controllers/userController')

const normalizePath = p => {
  try { return decodeURIComponent(p).replace(/\/+$/,'') } catch { return p.replace(/\/+$/,'') }
}

async function route(req, res) {
  const parsed = url.parse(req.url, true)
  const path = normalizePath(parsed.pathname || '/')
  if (req.method === 'GET' && path === '/geo/localizar-ip') {
    return geoController.locateIp(req, res, parsed.query)
  }
  if (req.method === 'POST') {
    const body = await readJsonBody(req)
    if (path === '/auth/login') return authController.login(req, res, body)
    if (path === '/identity/numero-letras') return identityController.numberToLetters(req, res, body)
    if (path === '/identity/verificar-cedula') return identityController.verifyId(req, res, body)
    if (path === '/identity/calcular-edad') return identityController.calcAge(req, res, body)
    if (path === '/identity/genero') return identityController.gender(req, res, body)
    if (path === '/geo/validar-ip') return geoController.validateIp(req, res, body)
    if (path === '/text/normalizar-texto') return textController.normalize(req, res, body)
    if (path === '/text/limpiar-caracteres') return textController.clean(req, res, body)
    if (path === '/security/evaluar-password') return securityController.evaluate(req, res, body)
    if (path === '/user/create-user' || path === '/user/créate-user') return userController.create(req, res, body)
  }
  res.statusCode = 404
  sendJson(res, { ok: false, error: 'No encontrado' })
}

module.exports = { route }
