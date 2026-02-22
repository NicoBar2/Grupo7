const { httpGetJson } = require('../utils/net')
const { removeAccents } = require('../utils/strings')

function numberToSpanish(n) {
  n = Number(n)
  if (!Number.isFinite(n)) return ''
  if (n === 0) return 'cero'
  const u = ['','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve']
  const t10 = ['diez','once','doce','trece','catorce','quince','dieciseis','diecisiete','dieciocho','diecinueve']
  const t = ['','','veinte','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa']
  const h = ['','cien','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos']
  function tens(x){
    if (x<10) return u[x]
    if (x<20) return t10[x-10]
    if (x<30) return x===20?'veinte':'veinti'+u[x-20]
    const d=Math.floor(x/10), r=x%10
    return r? t[d]+' y '+u[r]: t[d]
  }
  function hundreds(x){
    if (x<100) return tens(x)
    if (x===100) return 'cien'
    const c=Math.floor(x/100), r=x%100
    return h[c]+' '+tens(r)
  }
  function thousands(x){
    if (x<1000) return hundreds(x)
    const th=Math.floor(x/1000), r=x%1000
    const ths= th===1?'mil': hundreds(th)+' mil'
    return r? ths+' '+hundreds(r): ths
  }
  if (n<1000000) return thousands(n)
  const m=Math.floor(n/1000000), r=n%1000000
  const ms= m===1?'un millon': hundreds(m)+' millones'
  return r? ms+' '+thousands(r): ms
}

function luhnValid(s) {
  if (typeof s !== 'string') return false
  if (!/^\d{8,12}$/.test(s)) return false
  let sum=0, alt=false
  for (let i=s.length-1;i>=0;i--) {
    let n = s.charCodeAt(i)-48
    if (alt) { n*=2; if (n>9) n-=9 }
    sum+=n
    alt=!alt
  }
  return sum%10===0
}

function ageFrom(dateStr) {
  if (typeof dateStr !== 'string') return 0
  let d
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) d = new Date(dateStr+'T00:00:00Z')
  else if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)) {
    const [dd,mm,yy] = dateStr.split('/')
    d = new Date(`${yy}-${mm}-${dd}T00:00:00Z`)
  } else d = new Date(dateStr)
  if (isNaN(d.getTime())) return 0
  const now = new Date()
  let age = now.getUTCFullYear() - d.getUTCFullYear()
  const m = now.getUTCMonth() - d.getUTCMonth()
  if (m < 0 || (m === 0 && now.getUTCDate() < d.getUTCDate())) age--
  return age
}

function ageInfo(dateStr) {
  if (!dateStr) return { error: 'Fecha no enviada' }
  let d
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) d = new Date(dateStr+'T00:00:00Z')
  else if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateStr)) {
    const [dd,mm,yy] = dateStr.split('/')
    d = new Date(`${yy}-${mm}-${dd}T00:00:00Z`)
  } else d = new Date(dateStr)
  if (isNaN(d.getTime())) return { error: 'Fecha invalida' }
  const now = new Date()
  if (d.getTime() > now.getTime()) return { error: 'La fecha no puede ser futura' }
  const edad = ageFrom(dateStr)
  return { edad, mayorDeEdad: edad >= 18 }
}

async function genderFromFullName(fullName) {
  if (typeof fullName !== 'string') return { name:'', gender:'unknown', probability:0 }
  const cleaned = removeAccents(fullName).trim()
  const name = cleaned.split(/\s+/)[0].toLowerCase()
  if (!name) return { name:'', gender:'unknown', probability:0 }
  const data = await httpGetJson(`https://api.genderize.io/?name=${encodeURIComponent(name)}`)
  return { name, gender: data.gender || 'unknown', probability: data.probability || 0 }
}

function validateEC(id) {
  if (!/^\d{10}$/.test(id)) return false
  const prov = parseInt(id.slice(0,2),10)
  if (prov < 1 || prov > 24) return false
  const dig3 = parseInt(id[2],10)
  if (dig3 >= 6) return false
  const coef = [2,1,2,1,2,1,2,1,2]
  let sum = 0
  for (let i=0;i<9;i++) {
    let n = parseInt(id[i],10) * coef[i]
    if (n > 9) n -= 9
    sum += n
  }
  const ver = (10 - (sum % 10)) % 10
  return ver === parseInt(id[9],10)
}

function validateDO(id) {
  if (!/^\d{11}$/.test(id)) return false
  const coef = [1,2,1,2,1,2,1,2,1,2]
  let sum = 0
  for (let i=0;i<10;i++) {
    let n = parseInt(id[i],10) * coef[i]
    if (n > 9) n = Math.floor(n/10) + (n%10)
    sum += n
  }
  const ver = (10 - (sum % 10)) % 10
  return ver === parseInt(id[10],10)
}

function validateIdByCountry(id, country) {
  const c = (country || '').toUpperCase()
  let valid = false
  let method = 'luhn'
  if (c === 'EC' || c === 'ECUADOR') { valid = validateEC(id); method = 'ec' }
  else if (c === 'DO' || c === 'DOMINICANA') { valid = validateDO(id); method = 'do' }
  else { valid = luhnValid(id); method = 'luhn' }
  return { valid, country: c || 'N/A', method }
}

module.exports = { numberToSpanish, luhnValid, ageFrom, ageInfo, genderFromFullName, validateIdByCountry }
