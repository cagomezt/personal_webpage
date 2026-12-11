import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom'
import HashScroll from './components/HashScroll'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import ImpactPage from './pages/ImpactPage'
import ResumePage from './pages/ResumePage'

function App() {
  return (
    <Router basename="/personal_webpage">
      <HashScroll />
      <div className="app-shell">
        <SiteHeader />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/impact" element={<ImpactPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/cv" element={<Navigate to="/resume" replace />} />
            <Route path="/achievements" element={<Navigate to="/impact" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <SiteFooter />
      </div>
    </Router>
  )
}

export default App
