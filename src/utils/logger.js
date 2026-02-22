const fs = require('fs')
const path = require('path')

const logFile = path.join(__dirname, '..', '..', 'logs', 'app.log')

function ensureDir() {
  try { fs.mkdirSync(path.dirname(logFile), { recursive: true }) } catch {}
}

function logger(level, message, meta) {
  ensureDir()
  const line = JSON.stringify({ time: new Date().toISOString(), level, message, meta })
  try { fs.appendFileSync(logFile, line + '\n') } catch {}
}

module.exports = { logger }
