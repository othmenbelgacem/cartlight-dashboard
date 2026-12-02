import { describe, expect, it } from 'vitest'
import { seasonEndFor } from './stats'

describe('seasonEndFor', () => {
  it('points to this Christmas before it arrives', () => {
    expect(seasonEndFor(new Date(2026, 10, 18, 9, 0))).toEqual(new Date(2026, 11, 25))
  })

  it('still points to Christmas Day while it is Christmas Day', () => {
    expect(seasonEndFor(new Date(2026, 11, 25, 12, 0))).toEqual(new Date(2026, 11, 25))
  })

  it('moves on to next Christmas once it is over', () => {
    expect(seasonEndFor(new Date(2026, 11, 26, 0, 0))).toEqual(new Date(2027, 11, 25))
    expect(seasonEndFor(new Date(2027, 0, 5))).toEqual(new Date(2027, 11, 25))
  })
})
