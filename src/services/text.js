const { removeAccents, collapseSpaces } = require('../utils/strings')

function normalizeText(s) {
  if (typeof s !== 'string') return ''
  return collapseSpaces(removeAccents(s.toLowerCase()))
}

function cleanChars(s) {
  if (typeof s !== 'string') return ''
  return normalizeText(s).replace(/[^a-z0-9\s]/g, '')
}

module.exports = { normalizeText, cleanChars }
