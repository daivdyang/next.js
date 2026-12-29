'use client'
import { useState, useSyncExternalStore, ChangeEvent } from 'react'

// browser support never changes, so there is nothing to subscribe to
const subscribeNoop = () => () => {}


export default function Vibration() {
  const [time, setTime] = useState(200)
  // false on the server, the real value in the browser
  const support = useSyncExternalStore(subscribeNoop, () => 'vibrate' in window.navigator, () => false)

  const onClickVibration = () => {
    if (!support) return

    const isVibrate = window.navigator.vibrate(time)
    console.log('isVibrate', isVibrate)
  }

  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const time = Number(e.target.value)
    console.log('time', time)
    setTime(time)
  }

  return (
    <div className="border-4 p-4">
      <div>{ `支援震動: ${support.toString()}` }</div>
      <div>
        <label htmlFor="vibrate">震動時間(ms):</label>
        <input type="number" id="vibrate" value={time} onChange={onInputChange} />
      </div>
      <button className="my-4 rounded-xl p-2 bg-[#0000001d]" onClick={onClickVibration}>震動</button>
    </div>
  )
}