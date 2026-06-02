import { MAIN_SLOTS, SUB_SLOTS } from './data.js'

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
export const fmtPower = (n) => (Number(n) || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })
export const tf = (str, vars) => Object.keys(vars || {}).reduce((s, k) => s.split('{' + k + '}').join(vars[k]), str)
export const teamLabel = (t, id) => id === 'A' ? t.team_a : t.team_b
export const teamServer = (t, id) => id === 'A' ? t.team_a_server : t.team_b_server
export const teamKorea = (t, id) => id === 'A' ? t.team_a_korea : t.team_b_korea

export function rankTeam(regs, team) {
  const list = regs.filter((r) => r.team === team)
  const sorted = list.slice().sort((a, b) => b.power - a.power)
  let mainCount = list.filter((r) => r.role === 'main').length
  let subCount = list.filter((r) => r.role === 'sub').length
  return sorted.map((r) => {
    let role = r.role
    if (!role) {
      if (mainCount < MAIN_SLOTS) { role = 'main'; mainCount++ }
      else if (subCount < SUB_SLOTS) { role = 'sub'; subCount++ }
      else role = 'wait'
    }
    return { ...r, computedRole: role }
  })
}

export function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br/>')
}

export function downloadWord(bodyHtml, filename) {
  const html = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Battle Plan</title></head><body>" + bodyHtml + '</body></html>'
  const blob = new Blob(['\ufeff', html], { type: 'application/msword' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url; a.download = filename
  document.body.appendChild(a); a.click(); document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
