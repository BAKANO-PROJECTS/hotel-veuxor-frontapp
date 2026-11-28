// Chequeo del formato de teléfono. Correr con: node scripts/check-format.ts
import assert from 'node:assert/strict'
import { formatPhoneEc, isPhoneEc } from '../src/utils/format.ts'

assert.equal(formatPhoneEc('0991234567'), '099 123 4567')
assert.equal(formatPhoneEc('099123'), '099 123')
assert.equal(formatPhoneEc('09912345678999'), '099 123 4567') // corta en 10 dígitos
assert.equal(formatPhoneEc('072932423'), '07 293 2423')
assert.equal(formatPhoneEc('+593991234567'), '+593 99 123 4567')
assert.equal(formatPhoneEc('099-123.4567'), '099 123 4567')
assert.equal(formatPhoneEc(''), '')

assert.ok(isPhoneEc('099 123 4567'))
assert.ok(isPhoneEc('07 293 2423'))
assert.ok(isPhoneEc('+593 99 123 4567'))
assert.ok(!isPhoneEc('099 123'))
assert.ok(!isPhoneEc('123456789'))

console.log('format: ok')
