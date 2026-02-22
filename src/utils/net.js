const https = require('https')

function httpGetJson(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, resp => {
      const chunks = []
      resp.on('data', c => chunks.push(c))
      resp.on('end', () => {
        const raw = Buffer.concat(chunks).toString('utf8')
        try { resolve(JSON.parse(raw)) } catch { resolve({}) }
      })
    })
    req.on('error', err => reject(err))
    req.end()
  })
}

module.exports = { httpGetJson }
