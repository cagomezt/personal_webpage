import { describe, expect, it } from 'vitest'
import impact from './impact.json'

const EMAIL = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i
const PHONE = /\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}/
const FORBIDDEN = [
  /\bAirflow\b/i,
  /\bdbt\b/i,
  /\b377\b/,
  /\$1M/,
  /\$400K/,
  /to the cent/i,
  /Closed a 31%/i,
  /\bMongoDB\b/i,
  /\bRedis\b/i,
  /\bBigQuery\b/i,
  /\bGitHub Actions\b/i,
  /\bKubernetes\b/i,
  /\bTerraform\b/i,
  /C#/,
  /\bTypeScript\b/i,
]

describe('impact.json', () => {
  it('carries no personal contact information', () => {
    expect(EMAIL.test(JSON.stringify(impact))).toBe(false)
    expect(PHONE.test(JSON.stringify(impact))).toBe(false)
  })

  it('carries no banned claim', () => {
    for (const pattern of FORBIDDEN) {
      expect(pattern.test(JSON.stringify(impact)), pattern.source).toBe(false)
    }
  })

  it('has six themes', () => {
    expect(impact.themes).toHaveLength(6)
  })

  it('gives every theme a summary and at least three sourced items', () => {
    for (const theme of impact.themes) {
      expect(theme.summary.length).toBeGreaterThan(20)
      expect(theme.items.length).toBeGreaterThanOrEqual(3)
      for (const item of theme.items) {
        expect(item.headline.length).toBeGreaterThan(10)
        expect(item.detail.length).toBeGreaterThan(30)
        expect(item.source.length).toBeGreaterThan(0)
      }
    }
  })

  it('has an AI-assisted engineering band with sourced items', () => {
    expect(impact.band.title.length).toBeGreaterThan(0)
    expect(impact.band.summary.length).toBeGreaterThan(20)
    expect(impact.band.items.length).toBeGreaterThanOrEqual(3)
    for (const item of impact.band.items) {
      expect(item.source.length).toBeGreaterThan(0)
    }
  })

  it('states the verified numbers', () => {
    const text = JSON.stringify(impact)
    for (const value of ['55%', '236.9', '106.3', '82.7', '35.4', '$84K', '$17K', '$33K', '4,138', '2.7', '602.9', '23.7', '19.8', '37']) {
      expect(text).toContain(value)
    }
  })
})
