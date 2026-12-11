import { describe, expect, it } from 'vitest'
import { baseUrl, cvDocxUrl, cvPdfUrl, profilePhoto } from './assets'

describe('asset urls', () => {
  it('builds every url from the deployment base', () => {
    expect(baseUrl).toBe('/personal_webpage/')
    expect(profilePhoto).toBe('/personal_webpage/profile.jpg')
    expect(cvPdfUrl).toBe('/personal_webpage/Carlos_Gomez_Data_Engineer_CV.pdf')
    expect(cvDocxUrl).toBe('/personal_webpage/Carlos_Gomez_Data_Engineer_CV.docx')
  })
})
