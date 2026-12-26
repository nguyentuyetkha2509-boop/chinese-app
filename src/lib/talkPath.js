// Goi y bai tap noi theo dung cho nguoi hoc dang dung trong giao trinh.
import { LEVELS } from '../data/levels'
import { DIALOGUE_GROUPS } from '../data/dialogues'

const levelNumber = (label) => Number(label.match(/\d/)[0])

// Bai dau tien chua hoc la moc: cac bai truoc no deu da xong. Khong lay bai lon nhat da xong vi
// tien do cu suy tu SRS co the co bai xong nam rai rac phia sau.
function getFrontier(completedUnits) {
  for (const [i, level] of LEVELS.entries()) {
    const unit = level.units.find((u) => !completedUnits.includes(`${level.id}:${u.id}`))
    if (unit) return { level: i + 1, unit: unit.id }
  }
  return { level: LEVELS.length + 1, unit: 1 }
}

// Hoi thoai du tu de noi chua. Bai co `unit` thi xet toi tung bai hoc, con lai chi xet theo cap.
export function isTalkReady(dialogue, completedUnits) {
  const at = getFrontier(completedUnits)
  const level = levelNumber(dialogue.level)
  if (dialogue.unit) return level < at.level || (level === at.level && dialogue.unit < at.unit)
  return level <= at.level
}

// Lo trinh truoc, het thi moi toi bai theo cap tu de den kho; khong co bai vua suc thi tra null.
export function getNextTalk(completedUnits, spokenDialogues) {
  const path = DIALOGUE_GROUPS.find((g) => g.key === 'path').items
  const rest = DIALOGUE_GROUPS.filter((g) => g.key !== 'path')
    .flatMap((g) => g.items)
    .sort((a, b) => levelNumber(a.level) - levelNumber(b.level))
  return [...path, ...rest].find((d) => !spokenDialogues.includes(d.key) && isTalkReady(d, completedUnits)) ?? null
}
