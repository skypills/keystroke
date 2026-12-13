import test from 'node:test'
import assert from 'node:assert/strict'
import { countCorrect, computeWpm, computeAccuracy } from './stats.ts'

test('countCorrect compares characters by position', () => {
  assert.equal(countCorrect('abc', 'bca'), 0)
  assert.equal(countCorrect('hello', 'helxo'), 4)
  assert.equal(countCorrect('ab', 'abc'), 2)
})

test('computeWpm converts chars and seconds to words per minute', () => {
  assert.equal(computeWpm(100, 30), 40)
  assert.equal(computeWpm(50, 0), 0)
  assert.equal(computeWpm(10, -5), 0)
})

test('computeAccuracy returns a rounded percentage', () => {
  assert.equal(computeAccuracy(2, 4), 50)
  assert.equal(computeAccuracy(3, 3), 100)
  assert.equal(computeAccuracy(0, 0), 0)
})
