import { describe, expect, it } from 'vitest'
import cv from './cv.json'

const EMAIL = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i
const PHONE = /\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}/
const FORBIDDEN = [/\bAirflow\b/i, /\bdbt\b/i, /\b377\b/, /\$1M/, /\$400K/, /to the cent/i, /Closed a 31%/i]
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

function monthIndex(label: string): number {
  const [name, year] = label.trim().split(/\s+/)
  return MONTHS.indexOf(name.slice(0, 3).toLowerCase()) * 12 + Number(year)
}

function parsePeriod(period: string) {
  const [start, end] = period.split(/[–-]/).map((part) => part.trim())
  const startIdx = monthIndex(start)
  const endIdx = end === 'Present' ? Number.POSITIVE_INFINITY : monthIndex(end)
  return { startIdx, endIdx }
}

function allText(): string {
  return JSON.stringify(cv)
}

describe('cv.json', () => {
  it('carries no personal contact information', () => {
    expect(EMAIL.test(allText())).toBe(false)
    expect(PHONE.test(allText())).toBe(false)
  })

  it('carries no banned claim', () => {
    for (const pattern of FORBIDDEN) {
      expect(pattern.test(allText()), pattern.source).toBe(false)
    }
  })

  it('links only to LinkedIn and GitHub', () => {
    const urls = JSON.stringify(cv.personalInfo.contact).match(/https?:\/\/[^"\\]+/g) ?? []
    expect(urls).toHaveLength(2)
    expect(urls.some((u) => u.includes('linkedin.com/in/cagomezt'))).toBe(true)
    expect(urls.some((u) => u.includes('github.com/cagomezt'))).toBe(true)
  })

  it('lists six roles', () => {
    expect(cv.experience).toHaveLength(6)
  })

  it('has no gap and no overlap between consecutive roles', () => {
    for (let i = 0; i < cv.experience.length - 1; i += 1) {
      const newer = parsePeriod(cv.experience[i].period)
      const older = parsePeriod(cv.experience[i + 1].period)
      expect(older.endIdx, `${cv.experience[i + 1].title} -> ${cv.experience[i].title}`).toBe(newer.startIdx)
    }
  })

  it('gives every role a period, a location, a summary, achievements and tech', () => {
    for (const role of cv.experience) {
      expect(role.title.length).toBeGreaterThan(0)
      expect(role.company.length).toBeGreaterThan(0)
      expect(role.period.length).toBeGreaterThan(0)
      expect(role.location.length).toBeGreaterThan(0)
      expect(role.summary.length).toBeGreaterThan(30)
      expect(role.achievements.length).toBeGreaterThan(0)
      expect(role.tech.length).toBeGreaterThan(0)
    }
  })

  it('keeps the 2023 to 2025 Kixeye role that closes the timeline', () => {
    const dataEngineer = cv.experience.find((role) => role.title === 'Data Engineer')
    expect(dataEngineer).toBeDefined()
    expect(dataEngineer?.company).toBe('Kixeye')
    expect(dataEngineer?.period).toBe('Aug 2023 – Aug 2025')
  })

  it('states the verified headline numbers', () => {
    const text = allText()
    expect(text).toContain('4,138')
    expect(text).toContain('55%')
    expect(text).toContain('82.7')
    expect(text).toContain('35.4')
    expect(text).toContain('$84K')
    expect(text).toContain('$17K')
    expect(text).toContain('$33K')
    expect(text).toContain('$70K')
  })

  it('keeps the orchestration claim about the custom scheduler only', () => {
    expect(cv.skills.orchestration.join(' ')).toMatch(/custom DAG job engine/i)
  })
})
