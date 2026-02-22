const { sendJson } = require('../utils/response')
const { ok, error } = require('../utils/envelope')
const { numberToSpanish, luhnValid, ageFrom, genderFromFullName, ageInfo, validateIdByCountry } = require('../services/identity')

async function numberToLetters(req, res) {
  const body = req.body || {}
  const n = body.Number
  const text = numberToSpanish(n)
  if (!text) { res.statusCode = 400; return sendJson(res, error('Numero invalido')) }
  sendJson(res, ok({ input: n, texto: text }))
}

async function verifyId(req, res) {
  const body = req.body || {}
  const id = body.Identification
  const country = body.Country
  const v = validateIdByCountry(String(id||''), String(country||''))
  sendJson(res, ok(v))
}

async function calcAge(req, res) {
  const body = req.body || {}
  const d = body.Date
  const info = ageInfo(String(d||''))
  if (info.error) { res.statusCode = 400; return sendJson(res, error(info.error)) }
  sendJson(res, ok({ edad: info.edad, mayorDeEdad: info.mayorDeEdad }))
}

async function gender(req, res) {
  const body = req.body || {}
  const fullName = body.FullName
  if (!fullName) { res.statusCode = 400; return sendJson(res, error('No se envio el nombre a consultar')) }
  const g = await genderFromFullName(String(fullName||''))
  sendJson(res, ok({ input: fullName, genero: g.gender, probabilidad: g.probability }))
}

module.exports = { numberToLetters, verifyId, calcAge, gender }
