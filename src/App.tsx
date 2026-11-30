import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { SkillsMatrix } from './components/SkillsMatrix'
import { ProjectsSection } from './components/ProjectsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { CertificationsSection } from './components/CertificationsSection'
import { ContactSection } from './components/ContactSection'
import { CVPreviewModal } from './components/CVPreviewModal'
import { portfolioData } from './data/portfolioData'
import { ArrowUp } from 'lucide-react'

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#060B19] text-slate-900 dark:text-slate-100 transition-colors duration-300 selection:bg-cyan-500 selection:text-white flex flex-col justify-between">
        <Navbar onOpenCVModal={() => setCvModalOpen(true)} />
        
        <main className="flex-1">
          {/* Hero Section */}
          <Hero onOpenCVModal={() => setCvModalOpen(true)} />

          {/* Target anchor for About (smooth scroll to Hero) */}
          <div id="about" className="sr-only">About</div>

          {/* Technical Skills Matrix */}
          <SkillsMatrix />

          {/* Featured Projects with Category Tabs & Interactive Modals */}
          <ProjectsSection />

          {/* Experience, Leadership & Education */}
          <ExperienceSection />

          {/* Verified Certifications & Training with Interactive Certificate Viewer Modal */}
          <CertificationsSection />

          {/* Contact & Inquiry with Direct In-App CV Preview */}
          <ContactSection onOpenCVModal={() => setCvModalOpen(true)} />
        </main>

        {/* Global CV Preview Modal */}
        <CVPreviewModal
          isOpen={cvModalOpen}
          onClose={() => setCvModalOpen(false)}
          cvPath={portfolioData.personal.cvPath}
        />

        {/* Global Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-[#060B19]/50 backdrop-blur-md py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#06B6D4] via-[#10B981] to-[#F59E0B] p-[1.5px]">
                  <div className="w-full h-full bg-[#060B19] rounded-[6px] flex items-center justify-center">
                    <span className="font-extrabold text-xs text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] to-[#10B981]">
                      ME.
                    </span>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {portfolioData.personal.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Data Scientist | AI Engineer | BI Analyst
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 text-xs text-slate-500 dark:text-slate-400">
                <a href="#about" className="hover:text-cyan-500 transition-colors">About</a>
                <a href="#skills" className="hover:text-cyan-500 transition-colors">Skills</a>
                <a href="#projects" className="hover:text-cyan-500 transition-colors">Projects</a>
                <a href="#experience" className="hover:text-cyan-500 transition-colors">Experience</a>
                <a href="#certifications" className="hover:text-cyan-500 transition-colors">Certifications</a>
                <a href="#contact" className="hover:text-cyan-500 transition-colors">Contact</a>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={scrollToTop}
                  aria-label="Back to Top"
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 hover:text-cyan-500 transition-colors shadow-sm"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
              </div>

            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2">
              <p>© {new Date().getFullYear()} Mohamed Essam Mohamed Abdallah. All rights reserved.</p>
              <p className="flex items-center gap-1 font-mono text-[11px]">
                Built with React 18, TypeScript & Tailwind CSS
              </p>
            </div>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  )
}
