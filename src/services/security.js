function charsetSize(s) {
  let size = 0
  if (/[a-z]/.test(s)) size += 26
  if (/[A-Z]/.test(s)) size += 26
  if (/\d/.test(s)) size += 10
  if (/[^A-Za-z0-9]/.test(s)) size += 32
  return size || 1
}

function penaltyPatterns(s) {
  let p = 0
  if (/^(.)\1{3,}$/.test(s)) p += 10
  if (/0123|1234|2345|3456|4567|5678|6789/.test(s)) p += 10
  if (/abcd|qwer|asdf|zxcv/.test(s.toLowerCase())) p += 10
  if (/(?:[A-Za-z]\d){3,}/.test(s)) p += 5
  return p
}

function entropyBits(s) {
  const n = s.length
  const m = charsetSize(s)
  const base = Math.log2(m) * n
  const penalties = penaltyPatterns(s)
  return Math.max(0, base - penalties)
}

function evaluatePassword(text, params) {
  const s = typeof text === 'string' ? text : ''
  const cfg = Object.assign({ minLength:8, requireUpper:true, requireLower:true, requireNumber:true, requireSpecial:true }, params||{})
  let score = 0
  if (s.length >= cfg.minLength) score++
  if (cfg.requireUpper && /[A-Z]/.test(s)) score++
  if (cfg.requireLower && /[a-z]/.test(s)) score++
  if (cfg.requireNumber && /\d/.test(s)) score++
  if (cfg.requireSpecial && /[^A-Za-z0-9]/.test(s)) score++
  const bits = entropyBits(s)
  let nivel = 'bajo'
  if (bits >= 60 || score >= 4) nivel = 'alto'
  else if (bits >= 40 || score >= 3) nivel = 'medio'
  return { nivel, score, entropyBits: Math.round(bits), penalties: penaltyPatterns(s), requisitos: cfg }
}

module.exports = { evaluatePassword }
