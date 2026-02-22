const { sendJson } = require('../utils/response')
const { ok, error } = require('../utils/envelope')
const { createUser } = require('../services/user')
const { verifyToken } = require('../services/auth')
const { sendWelcome } = require('../services/email')

async function create(req, res) {
  const body = req.body || {}
  const auth = (req.headers && req.headers.authorization) || ''
  const m = auth.match(/^Bearer\s+(.+)$/i)
  const tok = m ? m[1] : ''
  const v = verifyToken(tok)
  if (!v.ok) {
    res.statusCode = 401
    return sendJson(res, error('No autorizado'))
  }
  const r = createUser(body)
  if (!r.ok) { res.statusCode = 400; return sendJson(res, error(r.error)) }
  await sendWelcome(r.user)
  sendJson(res, ok(r.user))
}

module.exports = { create }
