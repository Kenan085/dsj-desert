import { describe, it, expect } from 'vitest'
import { rankTeam, tf } from './utils.js'

describe('tf (string interpolation)', () => {
  it('replaces known tokens', () => {
    expect(tf('{n}/{cap} registered', { n: 3, cap: 30 })).toBe('3/30 registered')
  })
  it('leaves unknown tokens untouched', () => {
    expect(tf('hi {x}', {})).toBe('hi {x}')
  })
  it('handles no vars', () => {
    expect(tf('plain', null)).toBe('plain')
  })
})

describe('rankTeam', () => {
  const regs = [
    { id: '1', name: 'Alpha', power: 10, team: 'A', role: null },
    { id: '2', name: 'Bravo', power: 30, team: 'A', role: null },
    { id: '3', name: 'Charlie', power: 20, team: 'A', role: null },
    { id: '4', name: 'Delta', power: 5, team: 'B', role: null },
  ]

  it('sorts a team by power descending', () => {
    expect(rankTeam(regs, 'A').map((r) => r.name)).toEqual(['Bravo', 'Charlie', 'Alpha'])
  })

  it('excludes the other team', () => {
    expect(rankTeam(regs, 'A').find((r) => r.name === 'Delta')).toBeUndefined()
  })

  it('auto-assigns main within the slot limit', () => {
    // 3 players, 20 main slots → all main
    expect(rankTeam(regs, 'A').every((r) => r.computedRole === 'main')).toBe(true)
  })

  it('respects a pinned role over auto-ranking', () => {
    const pinned = regs.map((r) => (r.id === '2' ? { ...r, role: 'sub' } : r))
    const ranked = rankTeam(pinned, 'A')
    expect(ranked.find((r) => r.name === 'Bravo').computedRole).toBe('sub')
  })

  it('overflows to wait once main and sub slots are full', () => {
    // Build 32 players on team A; 20 main + 10 sub = 30, last 2 should be wait
    const many = Array.from({ length: 32 }, (_, i) => ({
      id: String(i), name: 'P' + i, power: 100 - i, team: 'A', role: null,
    }))
    const ranked = rankTeam(many, 'A')
    const counts = ranked.reduce((acc, r) => {
      acc[r.computedRole] = (acc[r.computedRole] || 0) + 1
      return acc
    }, {})
    expect(counts).toEqual({ main: 20, sub: 10, wait: 2 })
  })
})
