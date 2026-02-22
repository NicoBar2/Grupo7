const nodemailer = require('nodemailer')
const { cfg } = require('../config/config')
const { logger } = require('../utils/logger')

async function sendWelcome(user) {
  const host = cfg.smtp.host
  const port = cfg.smtp.port
  const userName = cfg.smtp.user
  const pass = cfg.smtp.pass
  if (!host || !port || !userName || !pass) {
    logger('warn', 'SMTP no configurado', { host, port })
    return false
  }
  const transport = nodemailer.createTransport({ host, port, auth: { user: userName, pass } })
  const subject = 'Bienvenido'
  const text = `Hola ${user.name}, tu usuario fue creado.`
  try {
    await transport.sendMail({ from: userName, to: user.email, subject, text })
    logger('info', 'SMTP enviado', { to: user.email })
    return true
  } catch (e) {
    logger('error', 'SMTP error', { message: e && e.message })
    return false
  }
}

module.exports = { sendWelcome }
