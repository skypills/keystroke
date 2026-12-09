type TextDisplayProps = {
  target: string;
  typed: string;
}

export function TextDisplay({ target, typed }: TextDisplayProps) {
  return target.split('').map((char, index) => {
    if (index < typed.length) {
      if (typed[index] === target[index]) {
        return <span key={index} className='correct'>{char}</span>;
      } else {
        return <span key={index} className='incorrect'>{char}</span>;
      }
    }
    return <span key={index} className='pending'>{char}</span>;
  })
}