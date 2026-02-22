const { sendJson } = require('../utils/response')
const { ok } = require('../utils/envelope')
const { normalizeText, cleanChars } = require('../services/text')

async function normalize(req, res) {
  const body = req.body || {}
  const t = body.Text
  const out = normalizeText(String(t||''))
  sendJson(res, ok({ input: t, result: out }))
}

async function clean(req, res) {
  const body = req.body || {}
  const t = body.Text
  const out = cleanChars(String(t||''))
  sendJson(res, ok({ input: t, result: out }))
}

module.exports = { normalize, clean }
