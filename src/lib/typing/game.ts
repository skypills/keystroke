export type Mode = 'time' | 'words' | 'quote'

export function isFinished(g: {
  mode: Mode
  typedLength: number
  targetLength: number
  timeLeft: number
}): boolean {
  return g.mode === 'time'
    ? g.timeLeft <= 0
    : g.typedLength >= g.targetLength
}
