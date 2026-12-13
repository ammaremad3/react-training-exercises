// Exercise 11 - Timer
import { useEffect, useState } from 'react'

export default function Timer() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return

    const intervalId = window.setInterval(() => {
      setSeconds((elapsedSeconds) => elapsedSeconds + 1)
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [running])

  function reset() {
    setRunning(false)
    setSeconds(0)
  }

  return (
    <div>
      <p>Elapsed time: {seconds} {seconds === 1 ? 'second' : 'seconds'}</p>
      <div className="actions">
        <button onClick={() => setRunning(true)} disabled={running}>Start</button>
        <button onClick={() => setRunning(false)} disabled={!running}>Stop</button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  )
}
