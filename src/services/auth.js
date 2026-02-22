function login(userName, password) {
  if (!userName || !password) return { ok:false, error:'Credenciales incompletas' }
  const token = Buffer.from(`${userName}:${Date.now()}`).toString('base64')
  return { ok:true, token }
}

function verifyToken(token) {
  if (typeof token !== 'string' || !token) return { ok:false }
  let raw
  try { raw = Buffer.from(token, 'base64').toString('utf8') } catch { return { ok:false } }
  const parts = raw.split(':')
  if (parts.length < 2) return { ok:false }
  const user = parts[0]
  const ts = Number(parts[1])
  if (!user || !Number.isFinite(ts)) return { ok:false }
  const ageMs = Date.now() - ts
  if (ageMs > 24*60*60*1000) return { ok:false }
  return { ok:true, user }
}

module.exports = { login, verifyToken }
