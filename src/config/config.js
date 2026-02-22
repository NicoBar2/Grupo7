const cfg = {
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 0,
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || ''
  }
}

module.exports = { cfg }
