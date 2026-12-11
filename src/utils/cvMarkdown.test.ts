import { describe, expect, it } from 'vitest'
import cv from '../data/cv.json'
import { generateMarkdownCV } from './cvMarkdown'

const EMAIL = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i
const PHONE = /\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}/

describe('generateMarkdownCV', () => {
  const md = generateMarkdownCV()

  it('starts with the name and the role', () => {
    expect(md.startsWith(`# ${cv.personalInfo.name}`)).toBe(true)
    expect(md).toContain(cv.personalInfo.title)
  })

  it('carries the location, the authorization and both links', () => {
    expect(md).toContain(cv.personalInfo.location)
    expect(md).toContain(cv.personalInfo.workAuthorization)
    expect(md).toContain(cv.personalInfo.contact.linkedin)
    expect(md).toContain(cv.personalInfo.contact.github)
  })

  it('carries no personal contact information', () => {
    expect(EMAIL.test(md)).toBe(false)
    expect(PHONE.test(md)).toBe(false)
  })

  it('carries every role with its period and every achievement', () => {
    for (const role of cv.experience) {
      expect(md).toContain(role.title)
      expect(md).toContain(role.company)
      expect(md).toContain(role.period)
      for (const achievement of role.achievements) {
        expect(md).toContain(achievement)
      }
    }
  })

  it('carries every education entry and both languages', () => {
    for (const entry of cv.education) {
      expect(md).toContain(entry.degree)
      expect(md).toContain(entry.institution)
    }
    for (const language of cv.languages) {
      expect(md).toContain(language)
    }
  })
})
