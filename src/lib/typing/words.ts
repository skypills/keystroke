export const enWords = [
  'the', 'and', 'for', 'you', 'with', 'that', 'this', 'have',
  'from', 'they', 'know', 'want', 'been', 'good', 'much', 'some',
  'time', 'very', 'when', 'come', 'here', 'just', 'like', 'long',
]

export function getRandomWords(count: number): string {
  const result: string[] = []
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(Math.random() * enWords.length)
    result.push(enWords[idx])
  }
  return result.join(' ');
}