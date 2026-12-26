// Phat cac cau thoai da thu san (public/voices), moi nhan vat mot giong that rieng.
// Khong dung giong cua may cho cac cau nay vi iPhone thuong chi co mot giong tieng Trung, doi cao do nghe van la mot nguoi.
import { enablePlaybackAudio } from './audioSession'
import { voiceId } from './voiceId'

const FETCH_LIMIT_MS = 4000
const KEEP = 160
const AT_ONCE = 4
const SILENCE = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA=='

const clips = new Map() // id -> URL trong bo nho
const loading = new Map() // id -> Promise
let audio = null
let turn = 0
let events = null

const player = () => (audio ??= new Audio())

// PHAI goi ngay trong lan cham: iPhone chi cho mot the audio tu phat ve sau neu no da duoc phat mot lan trong lan cham.
export function unlockVoices() {
  if (audio) return
  enablePlaybackAudio()
  player().src = SILENCE
  audio.play().catch(() => {})
}

function fetchClip(id) {
  if (clips.has(id)) return Promise.resolve(clips.get(id))
  if (loading.has(id)) return loading.get(id)
  const stop = new AbortController()
  const limit = setTimeout(() => stop.abort(), FETCH_LIMIT_MS)
  const job = fetch(`${import.meta.env.BASE_URL}voices/${id}.mp3`, { signal: stop.signal })
    .then(async (res) => {
      // May chu co the tra trang HTML thay cho file khong co
      if (!res.ok || !/audio/.test(res.headers.get('content-type') ?? '')) throw new Error('missing')
      const url = URL.createObjectURL(await res.blob())
      clips.set(id, url)
      while (clips.size > KEEP) {
        const [oldest, old] = clips.entries().next().value
        clips.delete(oldest)
        URL.revokeObjectURL(old)
      }
      return url
    })
    .finally(() => {
      clearTimeout(limit)
      loading.delete(id)
    })
  loading.set(id, job)
  return job
}

// Tai truoc ca tap de loi thoai vao ngay va mat mang giua chung van nghe duoc. lines: [[giong, chu Han]]
export function preloadVoices(lines) {
  const ids = [...new Set(lines.map(([voice, text]) => voiceId(voice, text)))]
  let gone = false
  const worker = async () => {
    while (ids.length && !gone) await fetchClip(ids.shift()).catch(() => {})
  }
  for (let i = 0; i < AT_ONCE; i += 1) worker()
  return () => { gone = true }
}

export function stopRecorded() {
  turn += 1
  events?.abort()
  events = null
  audio?.pause()
}

// onFail: chua thu, mat mang, hoac may khong cho phat. Bi stopRecorded cat ngang thi khong goi gi.
export async function playRecorded(voice, text, { rate = 1, onEnd, onFail }) {
  stopRecorded()
  unlockVoices()
  const mine = turn
  const finish = (run) => {
    if (mine !== turn) return
    stopRecorded()
    run?.()
  }
  try {
    const url = await fetchClip(voiceId(voice, text))
    if (mine !== turn) return
    enablePlaybackAudio()
    const el = player()
    el.src = url
    el.defaultPlaybackRate = rate
    el.playbackRate = rate
    events = new AbortController()
    const { signal } = events
    let sounding = false
    el.addEventListener('ended', () => finish(onEnd), { signal })
    el.addEventListener('error', () => finish(onFail), { signal })
    // Co cuoc goi den: coi nhu doc xong de man hinh khong bi treo
    el.addEventListener('pause', () => sounding && !el.ended && finish(onEnd), { signal })
    await el.play()
    sounding = true
  } catch {
    finish(onFail)
  }
}
