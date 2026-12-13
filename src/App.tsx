import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import './App.css'
import { TextDisplay } from './components/TextDisplay'
import { type TextLanguage, getRandomText, getTargetForMode } from './lib/typing/text'
import { isFinished, type Mode } from './lib/typing/game'
import { countCorrect, computeWpm, computeAccuracy } from './lib/stats'
import { type RunRecord, loadHistory, saveHistory } from './lib/storage'

type Settings = {
  mode: Mode
  timeSec: number
  wordLanguage: TextLanguage
}

const QUOTE_API = 'https://dummyjson.com/quotes/random'

function defaultSettingsFor(mode: Mode): Settings {
  return { mode, timeSec: 30, wordLanguage: 'english' }
}

function App() {
  const [settings, setSettings] = useState<Settings>(defaultSettingsFor('words'))
  const [target, setTarget] = useState(() => getTargetForMode('words', 'english', 30))
  const [typed, setTyped] = useState('')
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [timeLeft, setTimeLeft] = useState(settings.timeSec)
  const [now, setNow] = useState(() => Date.now())
  const [quoteStatus, setQuoteStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [history, setHistory] = useState<RunRecord[]>(() => loadHistory())

  const inputRef = useRef<HTMLInputElement>(null)
  const savedRef = useRef(false)
  const modeRef = useRef(settings.mode)

  const correctValue = countCorrect(target, typed)
  const seconds = startedAt === null ? 0 : (now - startedAt) / 1000
  const wpmValue = seconds >= 1 ? computeWpm(correctValue, seconds) : 0
  const accuracyValue = computeAccuracy(correctValue, typed.length)

  const finished = isFinished({
    mode: settings.mode,
    typedLength: typed.length,
    targetLength: target.length,
    timeLeft,
  })
  const running = startedAt !== null && !finished
  const quoteBusy = settings.mode === 'quote' && quoteStatus !== 'idle'
  const inputLocked = finished || quoteBusy
  const bestWpm = history.reduce((max, run) => Math.max(max, run.wpm), 0)

  useEffect(() => {
    if (settings.mode !== 'time' || !running) return
    const id = setInterval(() => {
      setNow(Date.now())
      setTimeLeft((t) => Math.max(0, t - 1))
    }, 1000)
    return () => clearInterval(id)
  }, [running, settings.mode])

  useEffect(() => {
    if (!finished) {
      savedRef.current = false
      return
    }
    if (savedRef.current) return
    savedRef.current = true

    const record: RunRecord = {
      id: crypto.randomUUID(),
      mode: settings.mode,
      language: settings.wordLanguage,
      wpm: wpmValue,
      accuracy: accuracyValue,
      seconds: Math.round(seconds),
      createdAt: Date.now(),
    }
    setHistory((prev) => {
      const next = [record, ...prev].slice(0, 50)
      saveHistory(next)
      return next
    })
    // save only when a run finishes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished])

  async function loadQuote(s: Settings) {
    setQuoteStatus('loading')
    setTyped('')
    setStartedAt(null)
    setTimeLeft(s.timeSec)

    try {
      const res = await fetch(QUOTE_API)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = (await res.json()) as { quote?: string }
      if (!data.quote) throw new Error('bad payload')
      if (modeRef.current !== 'quote') return
      setTarget(data.quote)
      setQuoteStatus('idle')
    } catch {
      if (modeRef.current !== 'quote') return
      setQuoteStatus('error')
    }
  }

  function resetRun(s: Settings) {
    savedRef.current = false
    setTyped('')
    setStartedAt(null)
    setTimeLeft(s.timeSec)
    setNow(Date.now())

    if (s.mode === 'quote') {
      void loadQuote(s)
      return
    }

    setQuoteStatus('idle')
    setTarget(getTargetForMode(s.mode, s.wordLanguage, s.timeSec))
  }

  function handleMode(mode: Mode) {
    modeRef.current = mode
    const next = defaultSettingsFor(mode)
    setSettings(next)
    resetRun(next)
  }

  function handleTimeSec(timeSec: number) {
    const next = { ...settings, timeSec }
    setSettings(next)
    resetRun(next)
  }

  function handleLanguage(wordLanguage: TextLanguage) {
    const next = { ...settings, wordLanguage }
    setSettings(next)
    resetRun(next)
  }

  function handleRestart() {
    resetRun(settings)
    inputRef.current?.focus()
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setNow(Date.now())
    if (startedAt === null) setStartedAt(Date.now())

    let value = e.target.value
    if (settings.mode === 'time') {
      if (value.length >= target.length) {
        setTarget((prev) => `${prev} ${getRandomText(settings.wordLanguage)}`)
      }
    } else {
      value = value.slice(0, target.length)
    }
    setTyped(value)
  }

  const cls = (active: boolean) => `mode ${active ? 'is-active' : ''}`

  return (
    <div className="App">
      <div className="mods-container">
        <button onClick={() => handleMode('time')} className={cls(settings.mode === 'time')}>
          Time
        </button>
        <button onClick={() => handleMode('words')} className={cls(settings.mode === 'words')}>
          Words
        </button>
        <button onClick={() => handleMode('quote')} className={cls(settings.mode === 'quote')}>
          Quote
        </button>
      </div>

      {settings.mode === 'time' && (
        <div className="mods-container">
          {[15, 30, 60].map((sec) => (
            <button key={sec} onClick={() => handleTimeSec(sec)} className={cls(settings.timeSec === sec)}>
              {sec}s
            </button>
          ))}
        </div>
      )}

      {settings.mode !== 'quote' && (
        <div className="mods-container">
          <button
            onClick={() => handleLanguage('english')}
            className={cls(settings.wordLanguage === 'english')}
          >
            English
          </button>
          <button
            onClick={() => handleLanguage('russian')}
            className={cls(settings.wordLanguage === 'russian')}
          >
            Russian
          </button>
        </div>
      )}

      {quoteBusy && (
        <div className="quote-status">
          {quoteStatus === 'loading' && <span>loading quote…</span>}
          {quoteStatus === 'error' && (
            <span>
              failed to load quote{' '}
              <button onClick={() => void loadQuote(settings)}>retry</button>
            </span>
          )}
        </div>
      )}

      <div className="counters">
        <span>Correct: {correctValue}</span>
        <span>WPM: {wpmValue}</span>
        <span>Accuracy: {accuracyValue}%</span>
        {settings.mode === 'time' && <span>Time: {timeLeft}</span>}
        <span>Best: {bestWpm} WPM</span>
      </div>

      <div className="textDisplay-container" onClick={() => inputRef.current?.focus()}>
        <TextDisplay target={target} typed={typed} />
      </div>

      <input
        ref={inputRef}
        autoFocus
        readOnly={inputLocked}
        onBlur={() => requestAnimationFrame(() => inputRef.current?.focus())}
        onPaste={(e) => e.preventDefault()}
        value={typed}
        onChange={handleChange}
        className="typing-input"
        aria-label="typing input"
      />

      {finished && (
        <div className="results">
          <h2>{settings.mode === 'time' ? "Time's up!" : 'Done!'}</h2>
          <p>
            WPM: {wpmValue} · Accuracy: {accuracyValue}% · Time: {Math.round(seconds)}s
          </p>
          <button onClick={handleRestart} className="mode">
            again
          </button>
        </div>
      )}

      {!finished && (
        <button onClick={handleRestart} className="mode">
          restart
        </button>
      )}
    </div>
  )
}

export default App
