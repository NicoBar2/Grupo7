function sendJson(res, obj) {
  res.end(JSON.stringify(obj))
}

module.exports = { sendJson }
