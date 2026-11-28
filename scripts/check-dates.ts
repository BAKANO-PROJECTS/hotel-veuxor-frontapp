// Chequeo de la lógica del calendario. Correr con: node scripts/check-dates.ts (Node 22.6+)
import assert from 'node:assert/strict'
import { monthMatrix, nightsBetween, pickRange, addDays, keyMove } from '../src/utils/dates.ts'

// Diciembre 2026 empieza en martes: un hueco (lunes) antes del 1
const dic = monthMatrix(new Date(2026, 11, 1))
assert.equal(dic[0][0], null)
assert.equal(dic[0][1]?.getDate(), 1)
assert.ok(dic.every((w) => w.length === 7))
assert.equal(dic.flat().filter(Boolean).length, 31)

// Febrero 2027 empieza en lunes: sin huecos al inicio
assert.equal(monthMatrix(new Date(2027, 1, 1))[0][0]?.getDate(), 1)

const d4 = new Date(2026, 11, 4)
const d7 = new Date(2026, 11, 7)
assert.equal(nightsBetween(d4, d7), 3)
assert.equal(nightsBetween(new Date(2026, 11, 31), new Date(2027, 0, 2)), 2)

// Rango: llegada → salida → reinicio
let r = pickRange(null, null, d4)
assert.deepEqual([r.start, r.end], [d4, null])
r = pickRange(r.start, r.end, d7)
assert.deepEqual([r.start, r.end], [d4, d7])
r = pickRange(r.start, r.end, addDays(d7, 2)) // con rango completo, reinicia
assert.deepEqual([r.start, r.end], [addDays(d7, 2), null])
r = pickRange(d7, null, d4) // anterior a la llegada: pasa a ser la nueva llegada
assert.deepEqual([r.start, r.end], [d4, null])
r = pickRange(d4, null, d4) // mismo día: no hay noche de 0, reinicia
assert.deepEqual([r.start, r.end], [d4, null])

// Teclado: el vie 4 dic 2026 → Inicio = lun 30 nov, Fin = dom 6 dic
assert.equal(keyMove('Home', d4)?.getDate(), 30)
assert.equal(keyMove('End', d4)?.getDate(), 6)
assert.equal(keyMove('ArrowDown', d4)?.getDate(), 11)
assert.equal(keyMove('PageDown', d4)?.getMonth(), 0)
assert.equal(keyMove('a', d4), null)

console.log('dates: ok')
