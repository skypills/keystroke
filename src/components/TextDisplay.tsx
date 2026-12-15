import { Fragment } from 'react'
import type { ReactNode } from 'react'

type TextDisplayProps = {
  target: string
  typed: string
}

function stateAt(index: number, char: string, typed: string): string {
  if (index >= typed.length) return 'pending'
  return typed[index] === char ? 'correct' : 'incorrect'
}

export function TextDisplay({ target, typed }: TextDisplayProps) {
  const words = target.split(' ')
  const caretIndex = Math.min(typed.length, target.length)

  const nodes: ReactNode[] = []
  let index = 0

  words.forEach((word, wordIndex) => {
    const wordStart = index

    nodes.push(
      <span className="word" key={`w-${wordIndex}`}>
        {Array.from(word).map((char, i) => {
          const charIndex = wordStart + i
          return (
            <Fragment key={charIndex}>
              {charIndex === caretIndex && <span className="caret" aria-hidden="true" />}
              <span className={`char ${stateAt(charIndex, char, typed)}`}>{char}</span>
            </Fragment>
          )
        })}
      </span>,
    )
    index += word.length

    if (wordIndex < words.length - 1) {
      const spaceIndex = index
      nodes.push(
        <Fragment key={`s-${wordIndex}`}>
          {spaceIndex === caretIndex && <span className="caret" aria-hidden="true" />}
          <span className={`char ${stateAt(spaceIndex, ' ', typed)}`}> </span>
        </Fragment>,
      )
      index += 1
    }
  })

  if (caretIndex >= target.length) {
    nodes.push(<span className="caret" key="caret-end" aria-hidden="true" />)
  }

  return <span className="text-display">{nodes}</span>
}
