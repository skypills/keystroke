import test from 'node:test'
import assert from 'node:assert/strict'
import { isFinished } from './game.ts'

test('words and quote finish when the text is fully typed', () => {
  assert.equal(isFinished({ mode: 'words', typedLength: 10, targetLength: 10, timeLeft: 30 }), true)
  assert.equal(isFinished({ mode: 'words', typedLength: 9, targetLength: 10, timeLeft: 30 }), false)
  assert.equal(isFinished({ mode: 'quote', typedLength: 10, targetLength: 10, timeLeft: 30 }), true)
})

test('time mode ignores text length and finishes on the timer', () => {
  assert.equal(isFinished({ mode: 'time', typedLength: 0, targetLength: 500, timeLeft: 0 }), true)
  assert.equal(isFinished({ mode: 'time', typedLength: 500, targetLength: 500, timeLeft: 5 }), false)
})
