import { cvDocxUrl, cvPdfUrl } from '../lib/assets'
import { downloadMarkdown } from '../utils/cvMarkdown'

export default function DownloadButtons() {
  return (
    <div className="download-buttons">
      <a className="button button-primary" href={cvPdfUrl}>
        <i className="fa-solid fa-file-pdf" aria-hidden="true" /> PDF
      </a>
      <a className="button button-secondary" href={cvDocxUrl}>
        <i className="fa-solid fa-file-word" aria-hidden="true" /> Word
      </a>
      <button type="button" className="button button-secondary" onClick={downloadMarkdown}>
        <i className="fa-solid fa-file-lines" aria-hidden="true" /> Plain text
      </button>
    </div>
  )
}
