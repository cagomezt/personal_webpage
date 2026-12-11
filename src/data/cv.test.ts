import { describe, expect, it } from 'vitest'
import cv from './cv.json'

const EMAIL = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i
const PHONE = /\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}/

// A guard array is exempt from the banned-string rule: a test has to be able
// to name what it forbids. Every pattern below must not match cv.json.
// "C#" is matched literally so it cannot hit the legitimate "C / C++" skill.
// "TypeScript" is banned only as a personal skill claim; cv.json lives in
// src/data/, so the whole document is checked here, while the footer's stack
// statement ("Built with React, TypeScript and Vite") lives in a component.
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
  /typescript/i,
]

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const LINKEDIN = 'https://www.linkedin.com/in/cagomezt/'
const GITHUB = 'https://github.com/cagomezt'

function monthIndex(label: string): number {
  const [name, year] = label.trim().split(/\s+/)
  return Number(year) * 12 + MONTHS.indexOf(name.slice(0, 3).toLowerCase())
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
    const urls = allText().match(/https?:\/\/[^"\\]+/g) ?? []
    expect(urls).toHaveLength(2)
    expect(urls).toContain(LINKEDIN)
    expect(urls).toContain(GITHUB)
  })

  it('states the location and the work authorization', () => {
    expect(cv.personalInfo).toHaveProperty('location')
    expect(cv.personalInfo).toHaveProperty('workAuthorization')
    expect(cv.personalInfo.location).toBe('Victoria, BC, Canada')
    expect(cv.personalInfo.workAuthorization).toBe('Authorized to work in Canada')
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
      expect(role).toHaveProperty('title')
      expect(role).toHaveProperty('company')
      expect(role).toHaveProperty('period')
      expect(role).toHaveProperty('location')
      expect(role).toHaveProperty('summary')
      expect(role).toHaveProperty('achievements')
      expect(role).toHaveProperty('tech')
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
    expect(dataEngineer).toHaveProperty('company', 'Kixeye')
    expect(dataEngineer).toHaveProperty('period', 'Aug 2023 – Aug 2025')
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
    expect(cv.skills).toHaveProperty('orchestration')
    expect(cv.skills.orchestration.join(' ')).toMatch(/custom DAG job engine/i)
  })

  it('carries the education entries and the languages', () => {
    expect(cv.education).toHaveLength(3)
    expect(cv.education[0]).toHaveProperty('degree', 'Master of Computer Science')
    expect(cv.education[0]).toHaveProperty('institution', 'University of Victoria')
    expect(cv.education[0]).toHaveProperty('year', '2015')
    expect(cv.education[1]).toHaveProperty('degree', 'Master of Computer Systems Engineering')
    expect(cv.education[1]).toHaveProperty('institution', 'Universidad del Valle del Cauca')
    expect(cv.education[1]).toHaveProperty('year', '2013')
    expect(cv.education[2]).toHaveProperty('degree', "Bachelor's in Computer Systems Engineering")
    expect(cv.education[2]).toHaveProperty('institution', 'Universidad Icesi')
    expect(cv.education[2]).toHaveProperty('year', '2005')
    expect(cv.languages).toEqual(['Spanish (Native)', 'English (Fluent)'])
  })
})
