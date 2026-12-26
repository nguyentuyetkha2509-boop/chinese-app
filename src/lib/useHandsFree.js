import { useCallback, useEffect, useRef, useState } from 'react'
import { unlockVoices } from './recorded'
import { speakChinese, speakVietnamese, stopSpeaking } from './tts'
import { speakLine } from './voiceLine'

const MAX_FAILS = 3

// Doc mot cau, luon ket thuc: may co luc khong bao onend lan onerror, khong co moc nay thi im mai
// ma nguoi hoc dang rua chen khong ra bam lai duoc.
// track giu moc nay de luc tam dung huy duoc, neu khong no se cat ngang cau doc cua luot sau.
function say(step, track) {
  return new Promise((resolve) => {
    const text = step.zh ?? step.vi
    const limit = setTimeout(() => {
      stopSpeaking()
      resolve('silent')
    }, 6000 + text.length * (step.zh ? 900 : 180))
    track.current = limit
    const done = (result) => {
      clearTimeout(limit)
      resolve(result)
    }
    const options = { rate: step.rate, pitch: step.pitch, onEnd: () => done('ok'), onError: (e) => done(e || 'error') }
    if (step.voice) speakLine(step.voice, text, options)
    else if (step.zh) {
      if (!speakChinese(text, options)) done('unsupported')
    } else speakVietnamese(text, options)
  })
}

// Chay lien tuc cac muc cua `queue` cho toi het `minutes`. Dung giua chung roi chay tiep thi doc lai muc dang do tu dau.
export function useHandsFree({ minutes, onItem, onMinute, onDone }) {
  const [playing, setPlaying] = useState(false)
  const [item, setItem] = useState(null)
  const [view, setView] = useState(null)
  const [shown, setShown] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [problem, setProblem] = useState(null) // null | 'voice' | 'hidden'
  const queue = useRef(null)
  const current = useRef(null)
  const run = useRef(0)
  const timer = useRef(null)
  const limit = useRef(null)
  const wake = useRef(null) // cat ngang luc dang im
  const clock = useRef(0)
  const latest = useRef({})
  latest.current = { minutes, onItem, onMinute, onDone }

  const halt = useCallback(() => {
    run.current += 1
    clearTimeout(timer.current)
    clearTimeout(limit.current)
    wake.current?.()
    stopSpeaking()
    setPlaying(false)
    setWaiting(false)
  }, [])

  const loop = useCallback(async () => {
    const mine = ++run.current
    const alive = () => run.current === mine
    let fails = 0
    setPlaying(true)
    setProblem(null)
    // Khong await gi truoc cau doc dau tien: iPhone chi cho doc neu goi ngay trong lan cham
    while (alive()) {
      if (!current.current) {
        if (clock.current >= latest.current.minutes * 60) {
          halt()
          latest.current.onDone()
          return
        }
        current.current = queue.current.next().value
      }
      const now = current.current
      setItem(now)
      setView(now.view)
      setShown(false)
      for (const step of now.steps) {
        if (step.view) setView(step.view)
        if (step.hide) setShown(false)
        if (step.show) setShown(true)
        if (step.wait) {
          setWaiting(true)
          await new Promise((resolve) => {
            wake.current = resolve
            timer.current = setTimeout(resolve, step.wait)
          })
        } else {
          setWaiting(false)
          const result = await say(step, limit)
          if (!alive()) return
          if (result === 'ok') fails = 0
          else if (step.zh && ++fails >= MAX_FAILS) {
            halt()
            setProblem('voice')
            return
          }
        }
        if (!alive()) return
      }
      latest.current.onItem(now)
      current.current = null
    }
  }, [halt])

  const start = useCallback((items) => {
    halt()
    unlockVoices()
    queue.current = items
    current.current = null
    clock.current = 0
    setSeconds(0)
    loop()
  }, [halt, loop])

  const skip = useCallback(() => {
    halt()
    current.current = null
    loop()
  }, [halt, loop])

  const again = useCallback(() => {
    halt()
    loop()
  }, [halt, loop])

  // Chi dem luc dang chay that
  useEffect(() => {
    if (!playing) return undefined
    const t = setInterval(() => {
      clock.current += 1
      setSeconds(clock.current)
      if (clock.current % 60 === 0) latest.current.onMinute()
    }, 1000)
    return () => clearInterval(t)
  }, [playing])

  // Giu man hinh sang: tat man hinh la dien thoai ngung doc. He thong tu nha khoa moi khi roi app.
  useEffect(() => {
    if (!playing || !navigator.wakeLock) return undefined
    let lock = null
    let gone = false
    navigator.wakeLock.request('screen').then((l) => {
      if (gone) l.release()
      else lock = l
    }).catch(() => {})
    return () => {
      gone = true
      lock?.release().catch(() => {})
    }
  }, [playing])

  useEffect(() => {
    const hide = () => {
      if (!document.hidden || !playing) return
      halt()
      setProblem('hidden')
    }
    document.addEventListener('visibilitychange', hide)
    return () => document.removeEventListener('visibilitychange', hide)
  }, [playing, halt])

  useEffect(() => halt, [halt])

  return { playing, item, view, shown, waiting, seconds, problem, start, pause: halt, resume: loop, skip, again }
}
