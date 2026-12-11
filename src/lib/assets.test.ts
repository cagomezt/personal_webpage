import { describe, expect, it } from 'vitest'
import { baseUrl, cvDocxUrl, cvPdfUrl, profilePhoto } from './assets'

describe('asset urls', () => {
  it('builds every url from the deployment base', () => {
    expect(baseUrl.endsWith('/')).toBe(true)
    expect(profilePhoto).toBe(`${baseUrl}profile.jpg`)
    expect(cvPdfUrl).toBe(`${baseUrl}Carlos_Gomez_Data_Engineer_CV.pdf`)
    expect(cvDocxUrl).toBe(`${baseUrl}Carlos_Gomez_Data_Engineer_CV.docx`)
  })
})
