import React, { useState, useEffect } from 'react'
import { Sun, Moon, FileText, Menu, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { portfolioData } from '../data/portfolioData'

interface NavbarProps {
  onOpenCVModal: () => void
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCVModal }) => {
  const { theme, toggleTheme } = useTheme()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#060B19]/80 dark:bg-[#060B19]/80 bg-white/80 backdrop-blur-md shadow-lg border-b border-slate-200/50 dark:border-slate-800/80'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Monogram */}
          <a
            href="#"
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#06B6D4] via-[#10B981] to-[#F59E0B] p-[2px] transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-[#060B19] dark:bg-[#060B19] rounded-[10px] flex items-center justify-center">
                <span className="font-extrabold text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] to-[#10B981]">
                  ME.
                </span>
              </div>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-[#06B6D4] transition-colors">
                Mohamed Essam
              </span>
              <span className="text-[10px] font-mono tracking-widest uppercase text-slate-500 dark:text-slate-400">
                AI & BI Portfolio
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {portfolioData.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#06B6D4] dark:hover:text-[#06B6D4] hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs: Theme Toggle & CV View */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Dark / Light Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Dark/Light Mode"
              className="p-2.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all shadow-sm"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#F59E0B] transition-transform rotate-0 hover:rotate-45" />
              ) : (
                <Moon className="w-4 h-4 text-[#06B6D4] transition-transform -rotate-12 hover:rotate-0" />
              )}
            </button>

            {/* View / Download CV Button (Opens Interactive Modal) */}
            <button
              onClick={onOpenCVModal}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#06B6D4] via-[#0284c7] to-[#2563eb] hover:from-[#0891b2] hover:to-[#1d4ed8] shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/35 transition-all duration-300 transform active:scale-95"
            >
              <FileText className="w-4 h-4" />
              <span>Resume / CV</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle Dark/Light Mode"
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#F59E0B]" />
              ) : (
                <Moon className="w-4 h-4 text-[#06B6D4]" />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden px-4 pt-2 pb-6 bg-white/95 dark:bg-[#060B19]/95 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 shadow-xl space-y-3">
          <div className="flex flex-col space-y-1">
            {portfolioData.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenCVModal()
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#06B6D4] to-[#2563eb]"
            >
              <FileText className="w-4 h-4" />
              <span>Resume / CV</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
