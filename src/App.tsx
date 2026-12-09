import { useState } from 'react'
import './App.css'

function App() {
  const [setting, setSettings] = useState({mode: 'words', timeSec: 30});

  return (
    <> 
      <div className="btns">
        <button onClick={() => setSettings({...setting, mode: 'time'})} className={`btn ${setting.mode === 'time' ? 'is-active' : ''}`}>Time</button>
        <button onClick={() => setSettings({...setting, mode: 'words'})} className={`btn ${setting.mode === 'words' ? 'is-active' : ''}`}>Words</button>
      </div>

      {setting.mode === 'time' && (
        <div className="btns">
          <button onClick={() => setSettings({...setting, timeSec: 15})} className={`btn ${setting.timeSec === 15 ? 'is-active' : ''}`}>15s</button>
          <button onClick={() => setSettings({...setting, timeSec: 30})} className={`btn ${setting.timeSec === 30 ? 'is-active' : ''}`}>30s</button>
          <button onClick={() => setSettings({...setting, timeSec: 60})} className={`btn ${setting.timeSec === 60 ? 'is-active' : ''}`}>60s</button>
        </div>
      )}
    </>
  )
}

export default App