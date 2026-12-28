// Run against index.html or packaged game.html. Restoring HK can build shops synchronously.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const source = fs.readFileSync(process.argv[2] || 'index.html','utf8')
const register = source.indexOf('HK137.vendor66=HK66.vendor')
assert(register > source.indexOf('const HK66=') && source.includes('const HK66='))
assert(register < source.indexOf('function disk063()'), 'Register vendors before save restoration')
