import { useState } from 'react'
import './App.css'

function App() {
  const [mode, setMode] = useState('time');
  return (
    <div className="btns">
      <button onClick={() => setMode('time')} className={`btn ${mode === 'time' ? 'is-active' : ''}`}>Time</button>
      <button onClick={() => setMode('words')} className={`btn ${mode === 'words' ? 'is-active' : ''}`}>Words</button>
    </div>
  )
}

export default App