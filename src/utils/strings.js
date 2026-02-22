function removeAccents(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

function collapseSpaces(s) {
  return s.replace(/\s+/g, ' ').trim()
}

module.exports = { removeAccents, collapseSpaces }
