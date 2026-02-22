const { sendJson } = require('../utils/response')
const { ok, error } = require('../utils/envelope')
const { login } = require('../services/auth')

async function loginCtl(req, res) {
  const body = req.body || {}
  const r = login(body.UserName, body.Password)
  if (!r.ok) { res.statusCode = 400; return sendJson(res, error('Credenciales incompletas')) }
  sendJson(res, ok({ token: r.token }))
}

module.exports = { login: loginCtl }
