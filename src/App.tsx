import { useState } from 'react'
import { useRef } from 'react'
import './App.css'
import { TextDisplay } from './components/TextDisplay'
import { getRandomWords } from './lib/typing/words'


function App() {
  const [settings, setSettings] = useState({ mode: 'words', timeSec: 30 });
  const [target, setTarget] = useState(() => getRandomWords(25));
  const [typed, setTyped] = useState('');
  const inputRef = useRef<HTMLInputElement>(null)

  function restart() {
    setTyped('');
    setTarget(getRandomWords(25));
    inputRef.current?.focus();
  }

  return (
    <>
      <div className="btns">
        <button onClick={() => setSettings({ ...settings, mode: 'time' })} className={`btn ${settings.mode === 'time' ? 'is-active' : ''}`}>Time</button>
        <button onClick={() => setSettings({ ...settings, mode: 'words' })} className={`btn ${settings.mode === 'words' ? 'is-active' : ''}`}>Words</button>
      </div>

      {settings.mode === 'time' && (
        <div className="btns">
          <button onClick={() => setSettings({ ...settings, timeSec: 15 })} className={`btn ${settings.timeSec === 15 ? 'is-active' : ''}`}>15s</button>
          <button onClick={() => setSettings({ ...settings, timeSec: 30 })} className={`btn ${settings.timeSec === 30 ? 'is-active' : ''}`}>30s</button>
          <button onClick={() => setSettings({ ...settings, timeSec: 60 })} className={`btn ${settings.timeSec === 60 ? 'is-active' : ''}`}>60s</button>
        </div>
      )}

      <button onClick={restart}>restart</button>

      <TextDisplay target={target} typed={typed} />
      <input
        ref={inputRef}
        value={typed}
        onChange={(e) => setTyped(e.target.value)}
        autoFocus
        className='typing-input'
      />
    </>
)
}

export default App