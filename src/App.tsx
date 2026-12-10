import { useState } from 'react'
import { useRef } from 'react'
import './App.css'
import { TextDisplay } from './components/TextDisplay'
import { getRandomWords } from './lib/typing/words'
import { countCorrect } from './lib/stats'
import { computeWpm } from './lib/stats'
import { computeAccuracy } from './lib/stats'


function App() {
  const [settings, setSettings] = useState({ mode: 'words', timeSec: 30, wordLanguage: 'english' });
  const [target, setTarget] = useState(() => getRandomWords(25));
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
    setTarget(getRandomWords(25));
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
          <button onClick={() => setSettings({ ...settings, wordLanguage: 'english' })} className={`mode ${settings.wordLanguage === 'english' ? 'is-active' : ''}`}>English</button>
          <button onClick={() => setSettings({ ...settings, wordLanguage: 'russian' })} className={`mode ${settings.wordLanguage === 'russian' ? 'is-active' : ''}`}>Russian</button>
          <button onClick={() => setSettings({ ...settings, wordLanguage: 'code' })} className={`mode ${settings.wordLanguage === 'code' ? 'is-active' : ''}`}>Code</button>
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