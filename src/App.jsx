import { useState, useEffect, useCallback, useMemo, useRef, lazy, Suspense } from 'react'
import { STORE, AUTH } from './firebase.js'
import { I18N, LANGS } from './data.js'
import { CSS } from './styles.js'
import { rankTeam, teamLabel, teamServer, teamArab, tf, fmtPower, uid, escapeHtml, downloadWord } from './utils.js'
import { FACILITIES, MAIN_SLOTS, SUB_SLOTS, CAP } from './data.js'
import * as XLSX from 'xlsx'

// 3D cinematic map — lazy-loaded so three.js never enters the main bundle.
const CinematicMap = lazy(() => import('./CinematicMap.jsx'))
function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')))
  } catch { return false }
}

/* ── Battlefield Map ── */
const TIER_COLOR = { prize: '#f0b454', start: '#7fa84a', t10: '#e0922f', t20: '#cdb07a' }
const MAP_NODES = [
  { num: '★', key: 'fac_silo', x: 400, y: 300, tier: 'prize', r: 34 },
  { num: '1', key: 'fac_info', x: 400, y: 150, tier: 'start', r: 22 },
  { num: '2', key: 'fac_arsenal', x: 230, y: 203, tier: 't10', r: 22 },
  { num: '3', key: 'fac_merc', x: 570, y: 203, tier: 't10', r: 22 },
  { num: '4', key: 'fac_refinery', x: 138, y: 300, tier: 'start', r: 22 },
  { num: '5', key: 'fac_hospital', x: 662, y: 300, tier: 'start', r: 22 },
  { num: '6', key: 'fac_oilfields', x: 248, y: 400, tier: 't20', r: 22 },
  { num: '7', key: 'fac_tech', x: 552, y: 400, tier: 'start', r: 22 },
]

function BattlefieldMap({ t }) {
  return (
    <>
      <svg className="ds-map" viewBox="0 0 800 580" xmlns="http://www.w3.org/2000/svg">
        {[210, 160, 110].map((rr, i) => (
          <ellipse key={i} cx="400" cy="300" rx={rr * 1.35} ry={rr} fill="none" stroke="#3a3422" strokeWidth="1" opacity="0.5" />
        ))}
        {MAP_NODES.slice(1).map((n) => (
          <line key={'l' + n.num} x1="400" y1="300" x2={n.x} y2={n.y} stroke="#4a4530" strokeWidth="1.2" opacity="0.7" />
        ))}
        <line x1="400" y1="512" x2="400" y2="334" stroke="#e0922f" strokeWidth="2" strokeDasharray="6 6" opacity="0.8" />
        <line x1="400" y1="68" x2="400" y2="266" stroke="#cf4a32" strokeWidth="1.5" strokeDasharray="5 7" opacity="0.5" />
        <rect x="262" y="26" width="276" height="42" rx="3" fill="rgba(207,74,50,0.16)" stroke="#cf4a32" strokeWidth="1.5" />
        <text x="400" y="53" textAnchor="middle" fontFamily="'Chakra Petch','Noto Sans Arabic'" fontSize="15" fontWeight="700" fill="#e08a76" letterSpacing="1">{t.map_enemy}</text>
        <rect x="262" y="512" width="276" height="42" rx="3" fill="rgba(127,168,74,0.16)" stroke="#7fa84a" strokeWidth="1.5" />
        <text x="400" y="539" textAnchor="middle" fontFamily="'Chakra Petch','Noto Sans Arabic'" fontSize="15" fontWeight="700" fill="#a7c66f" letterSpacing="1">{t.map_you}</text>
        {MAP_NODES.map((n) => {
          const c = TIER_COLOR[n.tier]
          return (
            <g key={n.num}>
              {n.tier === 'prize' && <circle cx={n.x} cy={n.y} r={n.r + 7} fill="none" stroke={c} strokeWidth="1" opacity="0.4" />}
              <circle cx={n.x} cy={n.y} r={n.r} fill={c + '22'} stroke={c} strokeWidth="2.4" />
              <text x={n.x} y={n.y + (n.tier === 'prize' ? 7 : 5)} textAnchor="middle"
                fontFamily="'Chakra Petch'" fontSize={n.tier === 'prize' ? 24 : 15} fontWeight="700" fill={c}>{n.num}</text>
              <text x={n.x} y={n.y + n.r + 15} textAnchor="middle"
                fontFamily="'Chakra Petch','Noto Sans Arabic'" fontSize="11.5" fontWeight="600" fill="#cbbf9e">{t[n.key]}</text>
            </g>
          )
        })}
      </svg>
      <div className="maplegend">
        <span><i style={{ borderColor: TIER_COLOR.prize, background: TIER_COLOR.prize + '33' }} />{t.map_prize}</span>
        <span><i style={{ borderColor: TIER_COLOR.start, background: TIER_COLOR.start + '33' }} />{t.unlock_start}</span>
        <span><i style={{ borderColor: TIER_COLOR.t10, background: TIER_COLOR.t10 + '33' }} />{t.unlock_10}</span>
        <span><i style={{ borderColor: TIER_COLOR.t20, background: TIER_COLOR.t20 + '33' }} />{t.unlock_20}</span>
      </div>
    </>
  )
}

/* ── Management Login ── */
function ManagementLogin({ t, onClose }) {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async () => {
    setErr(''); setBusy(true)
    try { await AUTH.signInManager(email.trim(), pw); onClose() }
    catch { setErr(t.err_mgmt || 'Sign-in failed. Check your email and password.') }
    finally { setBusy(false) }
  }
  return (
    <div className="ds-login" style={{ position: 'fixed', inset: 0, zIndex: 50, background: 'rgba(8,7,4,.72)' }}>
      <div className="ds-loginbox">
        <div className="ds-brand" style={{ justifyContent: 'center', marginBottom: 10 }}>
          <div className="ds-emblem"><span>DSJ</span></div>
          <div><h1 style={{ fontSize: 20 }}>{t.role_mgmt}</h1></div>
        </div>
        <div className="ds-field">
          <label className="ds-label">Email</label>
          <input className="ds-input" type="email" autoFocus value={email}
            onChange={(e) => setEmail(e.target.value)} placeholder="manager@example.com" />
        </div>
        <div className="ds-field">
          <label className="ds-label">{t.pw_label}</label>
          <input className="ds-input" type="password" value={pw}
            onChange={(e) => setPw(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submit()} placeholder={t.pw_ph} />
        </div>
        <p className="err">{err}</p>
        <div className="flexbtns" style={{ marginTop: 4 }}>
          <button className="ds-btn" style={{ flex: 1 }} disabled={busy} onClick={submit}>{t.enter_btn}</button>
          <button className="ds-btn ghost" disabled={busy} onClick={onClose}>{t.cancel}</button>
        </div>
      </div>
    </div>
  )
}

/* ── Guidelines ── */
function Guidelines({ t }) {
  const structs = ['fac_silo', 'fac_refinery', 'fac_hospital', 'fac_tech', 'fac_info', 'fac_arsenal', 'fac_merc', 'fac_oilfields']
  const unlockFor = (k) => { const f = FACILITIES.find((f) => f.nameKey === k); return f ? t[f.unlockKey] : '' }
  const [view3d, setView3d] = useState(false)
  const webgl = useMemo(hasWebGL, [])
  return (
    <>
      <div className="ds-panel">
        <div className="flexbtns" style={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div><h2 className="ds-h2">{t.map_t}</h2><p className="ds-sub" style={{ margin: 0 }}>{t.map_sub}</p></div>
          {webgl && (
            <div className="ds-langs" role="group" aria-label="Map view">
              <button className={'ds-lang' + (!view3d ? ' on' : '')} onClick={() => setView3d(false)}>2D</button>
              <button className={'ds-lang' + (view3d ? ' on' : '')} onClick={() => setView3d(true)}>3D</button>
            </div>
          )}
        </div>
        <div style={{ marginTop: 14 }}>
          {view3d
            ? <Suspense fallback={<BattlefieldMap t={t} />}><CinematicMap t={t} /></Suspense>
            : <BattlefieldMap t={t} />}
        </div>
      </div>
      <div className="ds-panel">
        <h2 className="ds-h2">{t.g_what_t}</h2>
        <p className="ds-sub">{t.g_what_b}</p>
        <div className="ds-grid2">
          {['A', 'B'].map((id) => (
            <div className="fac" style={{ margin: 0 }} key={id}>
              <div className="fac-head"><h4>{teamLabel(t, id)}</h4><span className="fac-unlock">{t.window_label}</span></div>
              <p className="fac-tip" style={{ margin: '8px 0 0', fontSize: 15 }}>
                <strong style={{ color: 'var(--amber-2)' }}>{teamServer(t, id)}</strong><br />{teamArab(t, id)}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="ds-panel">
        <h2 className="ds-h2">{t.g_struct_t}</h2>
        <p className="ds-sub">{t.g_struct_b}</p>
        <div className="gl-map">
          {structs.map((k) => (
            <div className="gl-card" key={k}>
              <div className="t">{unlockFor(k)}</div>
              <h5>{t[k]}</h5>
              <p>{t[k + '_d']}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="ds-panel">
        <h2 className="ds-h2">{t.g_score_t}</h2>
        <p className="ds-sub" style={{ margin: 0 }}>{t.g_score_b}</p>
      </div>
      <div className="ds-panel">
        <h2 className="ds-h2">{t.g_timeline_t}</h2>
        <ul className="timeline">
          <li><span className="tm">00:00</span><span className="tx">{t.tl_0}</span></li>
          <li><span className="tm">09:30</span><span className="tx">{t.tl_930}</span></li>
          <li><span className="tm">10:00</span><span className="tx">{t.tl_10}</span></li>
          <li><span className="tm">20:00</span><span className="tx">{t.tl_20}</span></li>
          <li><span className="tm">29:30</span><span className="tx">{t.tl_2930}</span></li>
        </ul>
      </div>
      <div className="ds-grid2">
        <div className="ds-panel">
          <h2 className="ds-h2">{t.g_strategy_t}</h2>
          <ul className="bullets">
            <li>{t.st1}</li><li>{t.st2}</li><li>{t.st3}</li><li>{t.st4}</li><li>{t.st5}</li>
          </ul>
        </div>
        <div className="ds-panel">
          <h2 className="ds-h2">{t.g_f2p_t}</h2>
          <ul className="bullets">
            <li>{t.f1}</li><li>{t.f2}</li><li>{t.f3}</li><li>{t.f4}</li>
          </ul>
        </div>
      </div>
    </>
  )
}

/* ── Register ── */
function Register({ t, regs, persistRegs, flash }) {
  const [name, setName] = useState('')
  const [power, setPower] = useState('')
  const [team, setTeam] = useState('')
  const [done, setDone] = useState(false)

  const submit = () => {
    const nm = name.trim()
    const pw = parseFloat(String(power).replace(/[^0-9.]/g, ""));
    if (!nm) return flash(t.t_name)
    if (!pw || pw <= 0) return flash(t.t_power)
    if (!team) return flash(t.t_team)
    const myUid = AUTH.uid()
    // Each member owns exactly one entry — the row created from this session's identity.
    const existing = regs.find((r) => r.ownerUid && r.ownerUid === myUid)
    let next
    if (existing) {
      next = regs.map((r) => r.id === existing.id ? { ...r, name: nm, power: pw, team, ts: Date.now() } : r)
      flash(t.t_updated)
    } else {
      next = [...regs, { id: uid(), name: nm, power: pw, team, role: null, ts: Date.now(), ownerUid: myUid }]
      flash(t.t_registered)
    }
    persistRegs(next); setDone(true)
  }

  const counts = { A: regs.filter((r) => r.team === 'A').length, B: regs.filter((r) => r.team === 'B').length }

  if (done) return (
    <div className="ds-panel" style={{ textAlign: 'center', padding: 40 }}>
      <h2 className="ds-h2">{tf(t.done_t, { name: name.trim() })}</h2>
      <p className="ds-sub" style={{ maxWidth: 480, margin: '0 auto 18px' }}>
        {teamLabel(t, team)} · {teamServer(t, team)} · {teamArab(t, team)} · {t.power_label} {fmtPower(power)}.<br />{t.done_sub}
      </p>
      <button className="ds-btn ghost" onClick={() => { setDone(false); setName(''); setPower(''); setTeam('') }}>{t.reg_another}</button>
    </div>
  )

  return (
    <div className="ds-panel">
      <h2 className="ds-h2">{t.reg_t}</h2>
      <p className="ds-sub">{t.reg_sub}</p>
      <div className="ds-grid2">
        <div className="ds-field">
          <label className="ds-label">{t.name_label}</label>
          <input className="ds-input" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.name_ph} />
        </div>
        <div className="ds-field">
          <label className="ds-label">{t.power_label}</label>
          <input className="ds-input ds-mono" value={power} onChange={(e) => setPower(e.target.value)} placeholder={t.power_ph} inputMode="decimal" />
        </div>
      </div>
      <label className="ds-label">{t.choose_team}</label>
      <div className="ds-teamopts">
        {['A', 'B'].map((id) => (
          <button type="button" key={id} className={'ds-teamcard' + (team === id ? ' on' : '')} aria-pressed={team === id} onClick={() => setTeam(id)}>
            <h4>{teamLabel(t, id)}</h4>
            <div className="srv">{teamServer(t, id)}</div>
            <div className="kr">{teamArab(t, id)}</div>
            <div className="kr" style={{ marginTop: 8 }}>{tf(t.count_reg, { n: counts[id], cap: CAP })}</div>
          </button>
        ))}
      </div>
      <button className="ds-btn" style={{ marginTop: 20 }} onClick={submit}>{t.submit_reg}</button>
      <p className="note" style={{ marginTop: 16 }}>{tf(t.reg_note, { main: MAIN_SLOTS, sub: SUB_SLOTS })}</p>
    </div>
  )
}

/* ── Roster ── */
function Roster({ t, regs, editable, persistRegs, flash }) {
  const setRole = (id, role) => { persistRegs(regs.map((r) => r.id === id ? { ...r, role } : r)); flash(t.t_role) }
  const pillText = { main: t.pill_main, sub: t.pill_sub, wait: t.pill_wait }
  return (
    <>
      {['A', 'B'].map((team) => {
        const ranked = rankTeam(regs, team)
        const mains = ranked.filter((r) => r.computedRole === 'main')
        const subs = ranked.filter((r) => r.computedRole === 'sub')
        const wait = ranked.filter((r) => r.computedRole === 'wait')
        return (
          <div className="ds-panel" key={team}>
            <h2 className="ds-h2">{teamLabel(t, team)} — {teamServer(t, team)}</h2>
            <p className="ds-sub">{teamArab(t, team)}</p>
            <div className="ds-stats">
              <div className="ds-stat"><div className="n">{mains.length}<span style={{ fontSize: 14, color: 'var(--muted)' }}>/{MAIN_SLOTS}</span></div><div className="l">{t.stat_main}</div></div>
              <div className="ds-stat"><div className="n">{subs.length}<span style={{ fontSize: 14, color: 'var(--muted)' }}>/{SUB_SLOTS}</span></div><div className="l">{t.stat_sub}</div></div>
              <div className="ds-stat"><div className="n">{wait.length}</div><div className="l">{t.stat_wait}</div></div>
              <div className="ds-stat"><div className="n">{ranked.length}</div><div className="l">{t.stat_total}</div></div>
            </div>
            {ranked.length === 0 ? <div className="empty">{t.no_reg_team}</div> : (
              <div className="ds-tablewrap">
                <table className="ds-table">
                  <thead><tr>
                    <th className="rank">{t.col_rank}</th><th>{t.col_name}</th><th>{t.col_power}</th><th>{t.col_status}</th>
                    {editable && <th>{t.col_setrole}</th>}
                  </tr></thead>
                  <tbody>
                    {ranked.map((r, i) => (
                      <tr key={r.id}>
                        <td className="rank">{i + 1}</td>
                        <td style={{ fontWeight: 600 }}>{r.name}</td>
                        <td className="ds-mono">{fmtPower(r.power)}</td>
                        <td><span className={'pill ' + r.computedRole}>{pillText[r.computedRole]}</span></td>
                        {editable && (
                          <td><div className="flexbtns">
                            <button className="ds-btn sm ghost" onClick={() => setRole(r.id, 'main')}>{t.btn_main}</button>
                            <button className="ds-btn sm ghost" onClick={() => setRole(r.id, 'sub')}>{t.btn_sub}</button>
                            <button className="ds-btn sm ghost" onClick={() => setRole(r.id, 'wait')}>{t.btn_wait}</button>
                            {r.role && <button className="ds-btn sm ghost" onClick={() => setRole(r.id, null)}>{t.btn_auto}</button>}
                          </div></td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {editable && <p className="note" style={{ marginTop: 12 }}>{t.roster_note}</p>}
          </div>
        )
      })}
    </>
  )
}

/* ── Battle Plan ── */
function freshPlan() { return FACILITIES.map((f) => ({ key: f.key, players: [], mission: '' })) }

function BattlePlan({ t, regs, plans, persistPlans, flash }) {
  const [team, setTeam] = useState('A')
  const stored = plans[team]
  const plan = (stored && stored.length ? stored : freshPlan()).map((p) => {
    const def = FACILITIES.find((f) => f.key === p.key) || {}
    return { ...p, name: t[def.nameKey], unlock: t[def.unlockKey], tip: t[def.tipKey] }
  })
  const roster = rankTeam(regs, team).filter((r) => r.computedRole !== 'wait')
  const saveRaw = (raw) => persistPlans({ ...plans, [team]: raw.map((p) => ({ key: p.key, players: p.players, mission: p.mission })) })
  const toggle = (k, id) => saveRaw(plan.map((f) => f.key !== k ? f : { ...f, players: f.players.includes(id) ? f.players.filter((p) => p !== id) : [...f.players, id] }))
  const setMission = (k, text) => saveRaw(plan.map((f) => f.key === k ? { ...f, mission: text } : f))
  const reset = () => { saveRaw(freshPlan()); flash(t.t_planreset) }
  const nameOf = (id) => regs.find((r) => r.id === id)?.name || '?'
  const powerOf = (id) => regs.find((r) => r.id === id)?.power || 0
  const assignedCount = new Set(plan.flatMap((f) => f.players)).size

  const exportWord = () => {
    const pillText = { main: t.pill_main, sub: t.pill_sub, wait: t.pill_wait }
    const rows = plan.map((f) => {
      const ps = f.players.length ? f.players.map((id) => `${nameOf(id)} (${fmtPower(powerOf(id))})`).join('; ') : `<i>${t.wp_unassigned}</i>`
      return `<tr>
      <td style="border:1px solid #c8b48a;padding:8px;vertical-align:top;width:22%;"><b>${escapeHtml(f.name)}</b><br/><span style="color:#9a7b3a;font-size:11px;">${escapeHtml(f.unlock)}</span></td>
      <td style="border:1px solid #c8b48a;padding:8px;vertical-align:top;width:38%;">${escapeHtml(ps)}</td>
      <td style="border:1px solid #c8b48a;padding:8px;vertical-align:top;width:40%;">${escapeHtml(f.mission) || `<span style="color:#999;">${escapeHtml(f.tip)}</span>`}</td>
    </tr>`
    }).join('')
    const ranked = rankTeam(regs, team)
    const rosterRows = ranked.map((r, i) => `<tr>
    <td style="border:1px solid #c8b48a;padding:5px 8px;">${i + 1}</td>
    <td style="border:1px solid #c8b48a;padding:5px 8px;">${escapeHtml(r.name)}</td>
    <td style="border:1px solid #c8b48a;padding:5px 8px;">${fmtPower(r.power)}</td>
    <td style="border:1px solid #c8b48a;padding:5px 8px;">${escapeHtml(pillText[r.computedRole])}</td>
  </tr>`).join('')
    const body = `<div style="font-family:Calibri,'Malgun Gothic',Arial,sans-serif;color:#1a1a1a;">
    <h1 style="color:#b06f1e;border-bottom:3px solid #e0922f;padding-bottom:6px;">${escapeHtml(t.wp_title)}</h1>
    <p style="font-size:14px;"><b>${escapeHtml(teamLabel(t, team))}</b> &nbsp;|&nbsp; ${escapeHtml(teamServer(t, team))} &nbsp;|&nbsp; ${escapeHtml(teamArab(t, team))}</p>
    <p style="color:#666;font-size:12px;">${escapeHtml(t.wp_generated)} ${new Date().toLocaleString()}</p>
    <h2 style="color:#b06f1e;margin-top:22px;">${escapeHtml(t.wp_assign)}</h2>
    <table style="border-collapse:collapse;width:100%;font-size:12.5px;">
      <tr style="background:#f0e3c8;"><th style="border:1px solid #c8b48a;padding:8px;text-align:left;">${escapeHtml(t.wp_facility)}</th>
      <th style="border:1px solid #c8b48a;padding:8px;text-align:left;">${escapeHtml(t.wp_players)}</th>
      <th style="border:1px solid #c8b48a;padding:8px;text-align:left;">${escapeHtml(t.wp_mission)}</th></tr>${rows}
    </table>
    <h2 style="color:#b06f1e;margin-top:24px;">${escapeHtml(t.wp_roster)}</h2>
    <table style="border-collapse:collapse;width:100%;font-size:12.5px;">
      <tr style="background:#f0e3c8;"><th style="border:1px solid #c8b48a;padding:5px 8px;text-align:left;">#</th>
      <th style="border:1px solid #c8b48a;padding:5px 8px;text-align:left;">${escapeHtml(t.col_name)}</th>
      <th style="border:1px solid #c8b48a;padding:5px 8px;text-align:left;">${escapeHtml(t.col_power)}</th>
      <th style="border:1px solid #c8b48a;padding:5px 8px;text-align:left;">${escapeHtml(t.wp_role)}</th></tr>${rosterRows}
    </table>
    <p style="color:#888;font-size:11px;margin-top:18px;">DSJ Alliance · ${escapeHtml(t._sub)}</p>
  </div>`
    downloadWord(body, `DSJ_DesertStorm_BattlePlan_Team${team}.doc`)
    flash(t.t_word)
  }

  return (
    <>
      <div className="ds-panel">
        <div className="flexbtns" style={{ justifyContent: 'space-between' }}>
          <div><h2 className="ds-h2">{t.bp_t}</h2><p className="ds-sub" style={{ margin: 0 }}>{t.bp_sub}</p></div>
          <div className="flexbtns">
            <button className="ds-btn" onClick={exportWord}>{t.export_word}</button>
            <button className="ds-btn ghost" onClick={reset}>{t.reset_plan}</button>
          </div>
        </div>
        <div className="divider" />
        <div className="ds-teamopts">
          {['A', 'B'].map((id) => (
            <button type="button" key={id} className={'ds-teamcard' + (team === id ? ' on' : '')} aria-pressed={team === id} onClick={() => setTeam(id)}>
              <h4>{teamLabel(t, id)}</h4><div className="srv">{teamServer(t, id)}</div><div className="kr">{teamArab(t, id)}</div>
            </button>
          ))}
        </div>
        <p className="note" style={{ marginTop: 14 }}>{tf(t.showing_players, { n: roster.length, m: assignedCount })}</p>
      </div>
      {roster.length === 0 ? <div className="ds-panel"><div className="empty">{t.no_active}</div></div> : (
        plan.map((f) => (
          <div className="fac" key={f.key}>
            <div className="fac-head"><h4>{f.name}</h4><span className="fac-unlock">{f.unlock}</span></div>
            <p className="fac-tip">{f.tip}</p>
            <div className="chiprow">
              {roster.map((r) => (
                <button type="button" key={r.id} className={'chip' + (f.players.includes(r.id) ? ' on' : '')} aria-pressed={f.players.includes(r.id)} onClick={() => toggle(f.key, r.id)}>
                  {r.name}<span className="pw">{fmtPower(r.power)}</span>
                </button>
              ))}
            </div>
            <textarea className="ds-textarea" placeholder={t.mission_ph} value={f.mission} onChange={(e) => setMission(f.key, e.target.value)} />
          </div>
        ))
      )}
    </>
  )
}

/* ── Management ── */
function Management({ t, regs, persistRegs, flash }) {
  const [edit, setEdit] = useState(null)
  const pillText = { main: t.pill_main, sub: t.pill_sub, wait: t.pill_wait }
  const remove = (id) => { if (!window.confirm(t.confirm_remove)) return; persistRegs(regs.filter((r) => r.id !== id)); flash(t.t_removed) }
  const saveEdit = () => {
    const pw = parseFloat(String(edit.power).replace(/[^0-9.]/g, "")) || 0;
    persistRegs(regs.map((r) => r.id === edit.id ? { ...r, name: edit.name.trim(), power: pw, team: edit.team } : r))
    setEdit(null); flash(t.t_updated2)
  }
  const autoAssign = () => { persistRegs(regs.map((r) => ({ ...r, role: null }))); flash(t.t_rolesreset) }
  const clearAll = () => { if (!window.confirm(t.confirm_clear)) return; persistRegs([]); flash(t.t_cleared) }
  const exportExcel = () => {
    const wb = XLSX.utils.book_new()
      ;['A', 'B'].forEach((team) => {
        const ranked = rankTeam(regs, team)
        const rows = ranked.map((r, i) => ({
          Rank: i + 1, Name: r.name, 'First Squad Power': r.power, Role: pillText[r.computedRole],
          Team: teamLabel(t, team), 'Server Time': teamServer(t, team), 'Arabn Time': teamArab(t, team),
          Registered: new Date(r.ts).toLocaleString(),
        }))
        const ws = XLSX.utils.json_to_sheet(rows.length ? rows : [{ Rank: '', Name: '(no registrations)', 'First Squad Power': '' }])
        ws['!cols'] = [{ wch: 6 }, { wch: 22 }, { wch: 18 }, { wch: 10 }, { wch: 12 }, { wch: 18 }, { wch: 20 }, { wch: 22 }]
        XLSX.utils.book_append_sheet(wb, ws, `Team ${team}`)
      })
    XLSX.writeFile(wb, 'DSJ_DesertStorm_Registrations.xlsx')
    flash(t.t_excel)
  }

  return (
    <>
      <div className="ds-panel">
        <h2 className="ds-h2">{t.mgmt_t}</h2>
        <p className="ds-sub">{t.mgmt_sub}</p>
        <div className="flexbtns">
          <button className="ds-btn" onClick={exportExcel}>{t.export_excel}</button>
          <button className="ds-btn ghost" onClick={autoAssign}>{t.autoassign}</button>
          <button className="ds-btn danger" onClick={clearAll}>{t.clearall}</button>
        </div>
        <p className="note" style={{ marginTop: 14 }}>{t.mgmt_note}</p>
      </div>

      {['A', 'B'].map((team) => {
        const list = rankTeam(regs, team)
        return (
          <div className="ds-panel" key={team}>
            <h2 className="ds-h2">{tf(t.team_regs, { team: teamLabel(t, team) })}</h2>
            <p className="ds-sub">{teamServer(t, team)} · {teamArab(t, team)}</p>
            {list.length === 0 ? <div className="empty">{t.no_reg}</div> : (
              <div className="ds-tablewrap">
                <table className="ds-table">
                  <thead><tr>
                    <th className="rank">{t.col_rank}</th><th>{t.col_name}</th><th>{t.col_power}</th>
                    <th>{t.col_status}</th><th>{t.col_registered}</th><th>{t.col_actions}</th>
                  </tr></thead>
                  <tbody>
                    {list.map((r, i) => (
                      <tr key={r.id}>
                        <td className="rank">{i + 1}</td>
                        <td style={{ fontWeight: 600 }}>{r.name}</td>
                        <td className="ds-mono">{fmtPower(r.power)}</td>
                        <td><span className={'pill ' + r.computedRole}>{pillText[r.computedRole]}</span></td>
                        <td style={{ color: 'var(--muted)', fontSize: 13 }}>{new Date(r.ts).toLocaleDateString()}</td>
                        <td><div className="flexbtns">
                          <button className="ds-btn sm ghost" onClick={() => setEdit({ id: r.id, name: r.name, power: r.power, team: r.team })}>{t.btn_edit}</button>
                          <button className="ds-btn sm danger" onClick={() => remove(r.id)}>{t.btn_remove}</button>
                        </div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )
      })}

      {edit && (
        <div className="ds-panel" style={{ borderColor: 'var(--amber)' }}>
          <h2 className="ds-h2">{t.edit_t}</h2>
          <div className="ds-grid2">
            <div className="ds-field"><label className="ds-label">{t.name_label}</label>
              <input className="ds-input" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></div>
            <div className="ds-field"><label className="ds-label">{t.power_label}</label>
              <input className="ds-input ds-mono" value={edit.power} onChange={(e) => setEdit({ ...edit, power: e.target.value })} inputMode="decimal" /></div>
          </div>
          <label className="ds-label">{t.choose_team}</label>
          <div className="ds-teamopts">
            {['A', 'B'].map((id) => (
              <button type="button" key={id} className={'ds-teamcard' + (edit.team === id ? ' on' : '')} aria-pressed={edit.team === id} onClick={() => setEdit({ ...edit, team: id })}>
                <h4>{teamLabel(t, id)}</h4><div className="srv">{teamServer(t, id)}</div><div className="kr">{teamArab(t, id)}</div>
              </button>
            ))}
          </div>
          <div className="flexbtns" style={{ marginTop: 18 }}>
            <button className="ds-btn" onClick={saveEdit}>{t.save_changes}</button>
            <button className="ds-btn ghost" onClick={() => setEdit(null)}>{t.cancel}</button>
          </div>
        </div>
      )}
    </>
  )
}

/* ── Save Status ── */
function SaveStatus({ status, t }) {
  if (!status) return null
  const cls = status === 'saving' ? 'saving' : status === 'ok' ? 'ok' : 'err'
  const label = status === 'saving' ? t.saving : status === 'ok' ? t.saved : t.save_err
  return <span className={'save-status ' + cls}>{label}</span>
}

/* ── Loading Skeleton ── */
function LoadingSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div className="ds-panel">
        <div className="sk sk-title" />
        <div className="sk sk-line" />
        <div className="sk sk-line" style={{ width: '72%' }} />
      </div>
      <div className="ds-stats">
        {[0, 1, 2, 3].map((i) => (
          <div className="ds-stat" key={i}>
            <div className="sk sk-num" />
            <div className="sk sk-line" style={{ width: '60%', margin: '10px 0 0' }} />
          </div>
        ))}
      </div>
      <div className="ds-panel">
        <div className="sk sk-row" /><div className="sk sk-row" /><div className="sk sk-row" />
      </div>
    </div>
  )
}

/* ── Root App ── */
export default function App() {
  const [lang, setLang] = useState('en')
  const [role, setRole] = useState(null)        // 'member' | 'management', set from auth
  const [authReady, setAuthReady] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [tab, setTab] = useState('guidelines')
  const [regs, setRegs] = useState([])
  const [plans, setPlans] = useState({ A: null, B: null })
  const [loaded, setLoaded] = useState(false)
  const [toast, setToast] = useState('')
  const [saveStatus, setSaveStatus] = useState(null)
  const saveTimer = useRef(null)
  const regsRef = useRef([])

  const t = useMemo(() => I18N[lang], [lang])
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    let unsubRegs, unsubPlans
    let regsReady = false, plansReady = false
    const checkLoaded = () => { if (regsReady && plansReady) setLoaded(true) }
    const unsubAuth = AUTH.watch(({ user, isManager }) => {
      setRole(user ? (isManager ? 'management' : 'member') : null)
      setAuthReady(true)
      if (user && !unsubRegs) {
        unsubRegs = STORE.onRegs((list) => { setRegs(list); regsReady = true; checkLoaded() })
        unsubPlans = STORE.onPlans((p) => { setPlans(p); plansReady = true; checkLoaded() })
      }
    })
    AUTH.ensureAnon().catch(() => { })
    return () => { unsubAuth && unsubAuth(); unsubRegs && unsubRegs(); unsubPlans && unsubPlans() }
  }, [])

  useEffect(() => {
    if (loaded) {
      const splash = document.getElementById('splash')
      if (splash) { splash.style.opacity = '0'; setTimeout(() => splash.remove(), 400) }
    }
  }, [loaded])

  const flash = useCallback((m) => { setToast(m); setTimeout(() => setToast(''), 2400) }, [])

  const showSave = (ok) => {
    setSaveStatus(ok ? 'ok' : 'err')
    clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => setSaveStatus(null), 2500)
  }

  useEffect(() => { regsRef.current = regs }, [regs])

  const persistRegs = useCallback((next) => {
    const prev = regsRef.current
    setRegs(next)
    setSaveStatus('saving')
    STORE.applyRegChanges(prev, next).then(() => showSave(true)).catch(() => showSave(false))
  }, [])

  const persistPlans = useCallback((next) => {
    setPlans(next)
    setSaveStatus('saving')
    STORE.setPlans(next).then(() => showSave(true)).catch(() => showSave(false))
  }, [])

  const LangSwitch = (
    <div className="ds-langs">
      {LANGS.map((l) => (
        <button key={l.id} className={'ds-lang' + (lang === l.id ? ' on' : '')} onClick={() => setLang(l.id)}>{l.label}</button>
      ))}
    </div>
  )

  if (!authReady || !role) return (
    <div className="ds-root" dir={dir} lang={lang}>
      <style>{CSS}</style>
      <div className="empty" style={{ paddingTop: 80, textAlign: 'center' }}>{t.conn_connecting}</div>
    </div>
  )

  const canMember = true               // everyone signed in is at least a member
  const isMgmt = role === 'management'
  const tabs = [
    { id: 'guidelines', label: t.tab_guidelines },
    canMember && { id: 'register', label: t.tab_register },
    canMember && { id: 'roster', label: t.tab_roster },
    isMgmt && { id: 'plan', label: t.tab_plan },
    isMgmt && { id: 'manage', label: t.tab_manage },
  ].filter(Boolean)

  const roleColor = role === 'management' ? '#7fa84a' : '#e0922f'
  const roleText = role === 'management' ? t.role_mgmt : t.role_member

  return (
    <div className="ds-root" dir={dir} lang={lang}>
      <style>{CSS}</style>
      <div className="ds-wrap">
        <header className="ds-top">
          <div className="ds-brand">
            <div className="ds-emblem"><span>DSJ</span></div>
            <div><h1>DSJ Alliance</h1><p>{t.brand_sub}</p></div>
          </div>
          <div className="ds-right">
            {LangSwitch}
            <SaveStatus status={saveStatus} t={t} />
            <span className="ds-badge"><i style={{ background: roleColor }} />{roleText}</span>
            {isMgmt
              ? <button className="ds-logout" onClick={async () => { await AUTH.signOutToAnon(); setTab('guidelines') }}>{t.signout}</button>
              : <button className="ds-logout" onClick={() => setShowLogin(true)}>{t.role_mgmt}</button>}
          </div>
        </header>

        <nav className="ds-tabs">
          {tabs.map((tb) => (
            <button key={tb.id} className={'ds-tab' + (tab === tb.id ? ' on' : '')} onClick={() => setTab(tb.id)}>{tb.label}</button>
          ))}
        </nav>

        <main className="ds-view" key={loaded ? tab : 'loading'}>
          {!loaded ? <LoadingSkeleton /> : (
            <>
              {tab === 'guidelines' && <Guidelines t={t} />}
              {tab === 'register' && canMember && <Register t={t} regs={regs} persistRegs={persistRegs} flash={flash} />}
              {tab === 'roster' && canMember && <Roster t={t} regs={regs} editable={isMgmt} persistRegs={persistRegs} flash={flash} />}
              {tab === 'plan' && isMgmt && <BattlePlan t={t} regs={regs} plans={plans} persistPlans={persistPlans} flash={flash} />}
              {tab === 'manage' && isMgmt && <Management t={t} regs={regs} persistRegs={persistRegs} flash={flash} />}
            </>
          )}
        </main>
      </div>
      {toast && <div className="toast">{toast}</div>}
      {showLogin && <ManagementLogin t={t} onClose={() => setShowLogin(false)} />}
    </div>
  )
}
