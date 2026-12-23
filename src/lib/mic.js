// Dung micro: nhan giong noi co san cua trinh duyet, va thu am de nghe lai.
//
// KHONG chay hai viec cung luc: tren dien thoai chung gianh micro cua nhau, ket qua la ca hai
// deu im lang. Vi vay noi dung hai hook nay phai cho cai kia dung han roi moi bat dau.
import { useEffect, useRef, useState } from 'react'
import { beginRecordAudio, endRecordAudio } from './audioSession'
import { stopSpeaking } from './tts'

export const SpeechRecognitionCtor =
  typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null

// Tra ve cau huong dan theo dung nguyen nhan loi micro, de nguoi dung biet can lam gi
// thay vi mot cau chung chung.
export function describeMicError(e) {
  switch (e?.name) {
    case 'NotAllowedError':
    case 'SecurityError':
      return 'Chưa được phép dùng micro. Trên iPhone: vào Cài đặt → Safari → Micrô (hoặc Cài đặt → Safari → Cài đặt trang web) và chọn Cho phép, rồi đóng hẳn app và mở lại.'
    case 'NotFoundError':
      return 'Không tìm thấy micro trên thiết bị này.'
    case 'NotReadableError':
    case 'AbortError':
      return 'Micro đang bị ứng dụng hoặc tab khác chiếm. Đóng các nơi đang dùng micro (cuộc gọi, ghi âm, tab khác) rồi thử lại.'
    case 'Unsupported':
      return 'Trình duyệt này chưa hỗ trợ ghi âm. Hãy mở app bằng Safari hoặc Chrome bản mới.'
    default:
      return `Không ghi âm được (${e?.name || 'lỗi không rõ'}). Hãy thử đóng hẳn app, mở lại và cấp quyền micro.`
  }
}

// Safari/iOS khong ho tro audio/webm - phai hoi trinh duyet dinh dang nao no
// thuc su dung roi gan dung vao Blob, neu khong audio ghi duoc se khong phat lai duoc.
const MIME_CANDIDATES = ['audio/webm', 'audio/mp4', 'audio/ogg']

export function pickSupportedMimeType() {
  if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) return ''
  return MIME_CANDIDATES.find((t) => MediaRecorder.isTypeSupported(t)) || ''
}

const NO_SPEECH_MS = 9000
const AFTER_SPEECH_MS = 2200

// onHeard(text, alternatives): text rong la khong nghe thay gi. onFail(kind): 'unavailable' la may nay
// khong dung duoc nhan giong (hay gap khi mo app tu man hinh chinh iPhone), 'denied', 'network'.
export function useListener({ onHeard, onFail }) {
  const [listening, setListening] = useState(false)
  const [interim, setInterim] = useState('')
  const current = useRef(null)
  const handlers = useRef({ onHeard, onFail })
  handlers.current = { onHeard, onFail }

  useEffect(
    () => () => {
      const recognition = current.current
      current.current = null
      if (!recognition) return
      recognition.abort()
      endRecordAudio()
    },
    []
  )

  function start() {
    if (current.current) return
    if (!SpeechRecognitionCtor) {
      handlers.current.onFail('unavailable')
      return
    }
    // Dung giong doc truoc khi mo mic, neu khong mic se thu luon tieng loa
    stopSpeaking()
    beginRecordAudio()
    const recognition = new SpeechRecognitionCtor()
    recognition.lang = 'zh-CN'
    // Nghe lien tuc: nguoi hoc hay ngap ngung giua cau, che do mac dinh se cat ngang
    recognition.continuous = true
    recognition.interimResults = true
    recognition.maxAlternatives = 3
    let heard = ''
    let options = []
    let failed = null
    let timer = null
    const stopAfter = (ms) => {
      clearTimeout(timer)
      timer = setTimeout(() => recognition.stop(), ms)
    }
    stopAfter(NO_SPEECH_MS)

    recognition.onresult = (e) => {
      const results = Array.from(e.results)
      heard = results.map((r) => r[0].transcript).join('')
      options = results.length === 1 ? Array.from(results[0]).map((a) => a.transcript) : []
      if (current.current === recognition) setInterim(heard)
      stopAfter(AFTER_SPEECH_MS)
    }
    recognition.onerror = (e) => {
      if (e.error === 'not-allowed') failed = 'denied'
      else if (e.error === 'network') failed = 'network'
      else if (e.error === 'service-not-allowed' || e.error === 'language-not-supported') failed = 'unavailable'
      else if (e.error === 'audio-capture') failed = 'denied'
    }
    recognition.onend = () => {
      clearTimeout(timer)
      // Da roi trang hoac da huy: khong dung vao trang thai nua
      if (current.current !== recognition) return
      current.current = null
      endRecordAudio()
      setListening(false)
      setInterim('')
      if (failed && !heard) handlers.current.onFail(failed)
      else handlers.current.onHeard(heard, options)
    }
    try {
      current.current = recognition
      recognition.start()
      setListening(true)
    } catch {
      clearTimeout(timer)
      current.current = null
      endRecordAudio()
      handlers.current.onFail('unavailable')
    }
  }

  // stop (khong phai abort) de may van tra ket qua cho phan da doc
  return { listening, interim, start, stop: () => current.current?.stop() }
}

const MAX_RECORD_MS = 40000

// Thu am giu ngay tren may, chi song trong luc mo trang.
export function useRecorder({ onError, onDone }) {
  const [status, setStatus] = useState('idle') // idle | requesting | recording
  const [url, setUrl] = useState(null)
  const live = useRef({ mounted: true })
  const urlRef = useRef(null)

  function clear() {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    urlRef.current = null
    setUrl(null)
  }

  useEffect(() => {
    const now = live.current
    now.mounted = true
    return () => {
      now.mounted = false
      clearTimeout(now.timer)
      if (now.recorder?.state === 'recording') now.recorder.stop()
      now.stream?.getTracks().forEach((t) => t.stop())
      if (now.stream) endRecordAudio()
      if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    }
  }, [])

  async function start() {
    if (status !== 'idle') return
    const now = live.current
    setStatus('requesting')
    stopSpeaking()
    try {
      if (typeof MediaRecorder === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
        throw Object.assign(new Error('unsupported'), { name: 'Unsupported' })
      }
      beginRecordAudio()
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!now.mounted) {
        stream.getTracks().forEach((t) => t.stop())
        endRecordAudio()
        return
      }
      const mimeType = pickSupportedMimeType()
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined)
      const chunks = []
      recorder.ondataavailable = (e) => chunks.push(e.data)
      recorder.onstop = () => {
        clearTimeout(now.timer)
        stream.getTracks().forEach((t) => t.stop())
        now.stream = null
        endRecordAudio()
        if (!now.mounted) return
        clear()
        urlRef.current = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || 'audio/webm' }))
        setUrl(urlRef.current)
        setStatus('idle')
        onDone()
      }
      recorder.start()
      now.stream = stream
      now.recorder = recorder
      now.timer = setTimeout(() => recorder.state === 'recording' && recorder.stop(), MAX_RECORD_MS)
      setStatus('recording')
    } catch (e) {
      endRecordAudio()
      if (!now.mounted) return
      setStatus('idle')
      onError(describeMicError(e))
    }
  }

  return { status, url, start, clear, stop: () => live.current.recorder?.state === 'recording' && live.current.recorder.stop() }
}
