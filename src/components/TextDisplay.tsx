import { Fragment } from 'react'

type TextDisplayProps = {
  target: string
  typed: string
}

export function TextDisplay({ target, typed }: TextDisplayProps) {
  const chars = target.split('')
  const caretIndex = Math.min(typed.length, chars.length)

  return (
    <span className="text-display">
      {chars.map((char, index) => {
        const state =
          index < typed.length
            ? typed[index] === char
              ? 'correct'
              : 'incorrect'
            : 'pending'

        return (
          <Fragment key={index}>
            {index === caretIndex && <span className="caret" aria-hidden="true" />}
            <span className={`char ${state}`}>{char}</span>
          </Fragment>
        )
      })}
      {caretIndex >= chars.length && <span className="caret" aria-hidden="true" />}
    </span>
  )
}
