const fs = require('fs')
const path = require('path')

function createUser(data) {
  const required = ['Id','Name','LastName','Email','PassWord']
  for (const k of required) { if (!data || !data[k]) return { ok:false, error:`Falta ${k}` } }
  const user = { id:String(data.Id), name:String(data.Name), lastName:String(data.LastName), email:String(data.Email), password:String(data.PassWord) }
  const outbox = path.join(__dirname, '..', '..', 'logs', 'email_outbox.log')
  try {
    fs.mkdirSync(path.dirname(outbox), { recursive: true })
    const subject = 'Bienvenido'
    const body = `Hola ${user.name}, tu usuario fue creado.`
    const line = JSON.stringify({ to:user.email, subject, body })
    fs.appendFileSync(outbox, line+'\n')
  } catch {}
  return { ok:true, user: { id:user.id, name:user.name, lastName:user.lastName, email:user.email } }
}

module.exports = { createUser }
