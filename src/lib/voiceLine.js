import { playRecorded } from './recorded'
import { speakChinese, stopSpeaking } from './tts'

// Ban thu da doc cham san, nen toc do thuong cua app (0.85) la phat nguyen toc do
const RECORDED_RATE = 0.85

// Doc mot cau bang giong cua nhan vat (khong ghi voice la doc luon bang giong may); chua co ban thu hoac mat mang thi doc bang giong may, chi doi cao do.
export function speakLine(voice, text, { rate = RECORDED_RATE, pitch = 1, onEnd, onError } = {}) {
  if (!voice) {
    speakChinese(text, { rate, pitch, onEnd, onError })
    return
  }
  stopSpeaking()
  playRecorded(voice, text, {
    rate: rate / RECORDED_RATE,
    onEnd,
    onFail: () => {
      if (!speakChinese(text, { rate, pitch, onEnd, onError })) onError?.('unsupported')
    }
  })
}
