const test = require('tape')
const { calculateEta } = require('../src/renderer/lib/time')

test('calculateEta does not wrap hours at 24', (t) => {
  // 25 hours, 30 minutes, 5 seconds worth of downloading left
  const secondsLeft = 25 * 3600 + 30 * 60 + 5
  const downloadSpeed = 1000 / secondsLeft
  t.equal(
    calculateEta(1000, downloadSpeed),
    '25 h 30 min 5 s remaining',
    'an ETA longer than a day shows the full number of hours'
  )
  t.end()
})

test('calculateEta handles exactly 24 hours', (t) => {
  const secondsLeft = 24 * 3600
  const downloadSpeed = 1000 / secondsLeft
  t.equal(
    calculateEta(1000, downloadSpeed),
    '24 h 0 min 0 s remaining',
    'a 24 hour ETA is reported as 24 hours, not 0'
  )
  t.end()
})
