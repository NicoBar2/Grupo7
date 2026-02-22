const { httpGetJson } = require('../utils/net')

function isIPv4(ip){ return /^((25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(25[0-5]|2[0-4]\d|[01]?\d\d?)$/.test(ip) }
function isIPv6(ip){ return /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/.test(ip) }

function clientIp(req, query){
  const hdr = req.headers['x-forwarded-for']
  const fromHdr = Array.isArray(hdr)? hdr[0]: (hdr||'').split(',')[0].trim()
  const cand = query && query.ip ? String(query.ip) : fromHdr || req.socket.remoteAddress || ''
  return cand.replace(/^::ffff:/,'')
}

async function locate(ip) {
  const data = await httpGetJson(`https://ipwho.is/${encodeURIComponent(ip)}`)
  return data
}

async function validate(ip) {
  const basic = isIPv4(ip) || isIPv6(ip)
  if (!basic) return { valid:false, type:'', info:{} }
  const info = await locate(ip)
  const valid = !!info && info.success !== false
  const type = isIPv4(ip)? 'ipv4': 'ipv6'
  return { valid, type, info }
}

module.exports = { clientIp, locate, validate, isIPv4, isIPv6 }
