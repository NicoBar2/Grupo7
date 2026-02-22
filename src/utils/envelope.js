function ok(data, mensaje) {
  return { esError: false, data, mensaje: mensaje || '' }
}

function error(mensaje, data) {
  return { esError: true, data: data === undefined ? null : data, mensaje: mensaje || '' }
}

module.exports = { ok, error }
