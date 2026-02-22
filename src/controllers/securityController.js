const { sendJson } = require('../utils/response')
const { ok } = require('../utils/envelope')
const { evaluatePassword } = require('../services/security')

async function evaluate(req, res) {
  const body = req.body || {}
  const text = body.Text
  const params = body.Params
  const r = evaluatePassword(String(text||''), params)
  sendJson(res, ok(r))
}

module.exports = { evaluate }
