import cvData from '../data/cv.json'

export function generateMarkdownCV(): string {
  const { personalInfo, skills, experience, education, languages } = cvData

  let md = `# ${personalInfo.name}\n\n`
  md += `**${personalInfo.title}**\n\n`
  md += `${personalInfo.location} · ${personalInfo.workAuthorization}\n\n`
  md += `LinkedIn: ${personalInfo.contact.linkedin} | GitHub: ${personalInfo.contact.github}\n\n`
  md += `---\n\n`
  md += `## Professional Summary\n\n${personalInfo.summary}\n\n`

  md += `## Technical Skills\n\n`
  md += `**Languages:** ${skills.languages.join(', ')}\n\n`
  md += `**Data and warehousing:** ${skills.dataWarehousing.join(', ')}\n\n`
  md += `**Machine learning and forecasting:** ${skills.machineLearning.join(', ')}\n\n`
  md += `**Cloud and DevOps:** ${skills.cloudDevops.join(', ')}\n\n`
  md += `**Orchestration:** ${skills.orchestration.join(', ')}\n\n`
  md += `**BI and integrations:** ${skills.bi.join(', ')}\n\n`
  md += `**Practices:** ${skills.practices.join(', ')}\n\n`

  md += `## Professional Experience\n\n`
  for (const role of experience) {
    md += `### ${role.title} · ${role.company}\n`
    md += `${role.period} · ${role.location}\n\n`
    md += `${role.summary}\n\n`
    for (const achievement of role.achievements) {
      md += `- ${achievement}\n`
    }
    md += `\n**Tech:** ${role.tech.join(', ')}\n\n`
  }

  md += `## Education\n\n`
  for (const entry of education) {
    md += `- **${entry.degree}** — ${entry.institution}, ${entry.year}\n`
  }

  md += `\n## Languages\n\n${languages.join(', ')}\n`
  return md
}

export function downloadMarkdown() {
  const blob = new Blob([generateMarkdownCV()], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Carlos_Gomez_Data_Engineer_CV.md'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
