const { sendJson } = require('../utils/response')
const { ok, error } = require('../utils/envelope')
const { clientIp, locate, validate } = require('../services/geo')

async function locateIp(req, res) {
  const ip = clientIp(req, req.query)
  const info = await locate(ip)
  sendJson(res, ok({ ip, info }))
}

async function validateIp(req, res) {
  const body = req.body || {}
  const ip = body.Ip_Address
  const v = await validate(String(ip||''))
  res.statusCode = v.valid ? 200 : 400
  if (!v.valid) return sendJson(res, error('IP invalida', v))
  sendJson(res, ok(v))
}

module.exports = { locateIp, validateIp }
