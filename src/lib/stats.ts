export function countCorrect(target: string, typed: string): number {
  let correctCharacters = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) correctCharacters++;
  }
  return correctCharacters;
}

export function computeWpm(correctChars: number, seconds: number): number {
  if (seconds === 0) return 0;
  const wpm = (correctChars / 5) / (seconds / 60)
  return Math.round(wpm);
}

export function computeAccuracy(correctChars: number, totalTyped: number): number {
  if (totalTyped === 0) return 0
  const accuracy = (correctChars / totalTyped) * 100;
  return Math.round(accuracy);
}