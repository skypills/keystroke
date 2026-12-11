import { useState } from 'react'
import { useRef } from 'react'
import './App.css'
import { TextDisplay } from './components/TextDisplay'
import { getRandomText, type TextLanguage } from './lib/typing/text'
import { countCorrect, computeWpm, computeAccuracy } from './lib/stats'

function App() {
  type Settings = {
    mode: 'time' | 'words';
    timeSec: number;
    wordLanguage: TextLanguage
  }

  const [settings, setSettings] = useState<Settings>({
    mode: 'words',
    timeSec: 30,
    wordLanguage: 'english',
  })

  const [target, setTarget] = useState(() => getRandomText(settings.wordLanguage));
  const [typed, setTyped] = useState('');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const correctValue = countCorrect(target, typed);
  const seconds = startedAt === null ? 0 : (Date.now() - startedAt) / 1000;
  const wpmValue = seconds >= 1 ? computeWpm(correctValue, seconds) : 0;
  const accuracyValue = computeAccuracy(correctValue, typed.length);

  const finished = typed.length >= target.length;

  function restart() {
    setTyped('');
    setStartedAt(null);
    setTarget(getRandomText(settings.wordLanguage));
    inputRef.current?.focus();
  }

  return (
    <div className="App">
      <div className="mods-container">
        <button onClick={() => setSettings({ ...settings, mode: 'time' })} className={`mode ${settings.mode === 'time' ? 'is-active' : ''}`}>Time</button>
        <button onClick={() => setSettings({ ...settings, mode: 'words' })} className={`mode ${settings.mode === 'words' ? 'is-active' : ''}`}>Words</button>
      </div>

      {settings.mode === 'time' && (
        <div className="mods-container">
          <button onClick={() => setSettings({ ...settings, timeSec: 15 })} className={`mode ${settings.timeSec === 15 ? 'is-active' : ''}`}>15s</button>
          <button onClick={() => setSettings({ ...settings, timeSec: 30 })} className={`mode ${settings.timeSec === 30 ? 'is-active' : ''}`}>30s</button>
          <button onClick={() => setSettings({ ...settings, timeSec: 60 })} className={`mode ${settings.timeSec === 60 ? 'is-active' : ''}`}>60s</button>
        </div>
      )}

      {settings.mode === 'words' && (
        <div className="mods-container">
          <button 
            onClick={() => {
              setSettings({ ...settings, wordLanguage: 'english' })
              setTarget(getRandomText('english'))
              setTyped('')
              setStartedAt(null)
            }}
            className={`mode ${settings.wordLanguage === 'english' ? 'is-active' : ''}`}
            >English
          </button>

          <button 
            onClick={() => {
              setSettings({ ...settings, wordLanguage: 'russian' })
              setTarget(getRandomText('russian'))
              setTyped('')
              setStartedAt(null)
            }}
            className={`mode ${settings.wordLanguage === 'russian' ? 'is-active' : ''}`}
            >Russian
          </button>
        </div>
      )}

      <div className='counters'>
        <span>Correct: {correctValue}</span>
        <span>Wpm: {wpmValue}</span>
        <span>accuracy: {accuracyValue}%</span>
      </div>

      <div className='textDisplay-container'>
        <TextDisplay target={target} typed={typed} />
      </div>

      <input
        ref={inputRef}
        autoFocus
        readOnly={finished}
        onBlur={() => requestAnimationFrame(() => inputRef.current?.focus())}
        value={typed}
        onChange={(e) => {
          if (startedAt === null) setStartedAt(Date.now());
          setTyped(e.target.value);
        }}
        className='typing-input'
      />

      {finished && (
        <span>Great!</span>
      )}

      <button onClick={restart} className="mode">restart</button>
    </div>
)
}

export default App