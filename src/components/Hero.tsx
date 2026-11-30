import React from 'react'
import {
  FileText,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  CheckCircle2,
} from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

interface HeroProps {
  onOpenCVModal: () => void
}

export const Hero: React.FC<HeroProps> = ({ onOpenCVModal }) => {
  const { personal, kpiStats } = portfolioData

  const getAccentStyles = (accent: 'cyan' | 'teal' | 'amber') => {
    switch (accent) {
      case 'cyan':
        return {
          border: 'border-[#06B6D4]/30 hover:border-[#06B6D4]',
          text: 'text-[#06B6D4]',
          bg: 'bg-[#06B6D4]/10',
          gradient: 'from-[#06B6D4]',
        }
      case 'teal':
        return {
          border: 'border-[#10B981]/30 hover:border-[#10B981]',
          text: 'text-[#10B981]',
          bg: 'bg-[#10B981]/10',
          gradient: 'from-[#10B981]',
        }
      case 'amber':
        return {
          border: 'border-[#F59E0B]/30 hover:border-[#F59E0B]',
          text: 'text-[#F59E0B]',
          bg: 'bg-[#F59E0B]/10',
          gradient: 'from-[#F59E0B]',
        }
    }
  }

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-[#06B6D4]/15 via-[#10B981]/15 to-[#F59E0B]/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-10 right-10 w-72 h-72 bg-[#06B6D4]/10 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Column */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-md text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm font-medium w-fit shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>{personal.badge}</span>
            </div>

            {/* Headline & Title */}
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                {personal.name}
              </h1>
              <p className="mt-3 text-lg sm:text-xl font-semibold bg-gradient-to-r from-[#06B6D4] via-[#10B981] to-[#F59E0B] bg-clip-text text-transparent">
                {personal.title}
              </p>
            </div>

            {/* Professional Summary */}
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {personal.summary}
            </p>

            {/* 4 KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {kpiStats.map((kpi, index) => {
                const styles = getAccentStyles(kpi.accent)
                return (
                  <div
                    key={index}
                    className={`p-3.5 sm:p-4 rounded-2xl bg-white/60 dark:bg-slate-900/60 border ${styles.border} backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 shadow-sm`}
                  >
                    <div className={`text-2xl sm:text-3xl font-extrabold ${styles.text}`}>
                      {kpi.value}
                    </div>
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1">
                      {kpi.label}
                    </div>
                    {kpi.description && (
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                        {kpi.description}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* CTAs & Social Links */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-[#06B6D4] to-[#2563eb] hover:from-[#0891b2] hover:to-[#1d4ed8] shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 transform active:scale-95 text-sm sm:text-base"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* View CV Interactive Modal Trigger */}
              <button
                onClick={onOpenCVModal}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 transition-all text-sm sm:text-base shadow-sm"
              >
                <FileText className="w-4 h-4 text-[#06B6D4]" />
                <span>View Resume / CV</span>
              </button>

              {/* Social Icons */}
              <div className="flex items-center gap-2.5 ml-auto sm:ml-0">
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-3 rounded-xl border border-slate-300 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#06B6D4] dark:hover:text-[#06B6D4] transition-all shadow-sm"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-xl border border-slate-300 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#10B981] dark:hover:text-[#10B981] transition-all shadow-sm"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${personal.socials.email}`}
                  aria-label="Email Me"
                  className="p-3 rounded-xl border border-slate-300 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#F59E0B] dark:hover:text-[#F59E0B] transition-all shadow-sm"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Hero Right Column: Profile with Framed Gradient & Floating Skill Pills */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-full max-w-sm sm:max-w-md">
              
              {/* Outer Subtle Gradient Border Glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#06B6D4] via-[#10B981] to-[#F59E0B] opacity-40 blur-lg transition duration-500 group-hover:opacity-60" />

              {/* Framed Portrait Card */}
              <div className="relative rounded-3xl p-[2px] bg-gradient-to-tr from-[#06B6D4] via-[#10B981] to-[#F59E0B] shadow-2xl">
                <div className="rounded-[22px] overflow-hidden bg-white dark:bg-[#060B19] p-2">
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 dark:bg-slate-900">
                    <img
                      src={personal.profileImage}
                      alt={personal.name}
                      className="w-full h-full object-cover object-top transition duration-500 hover:scale-105"
                      loading="eager"
                    />
                    
                    {/* Inner Bottom Gradient Scrim */}
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060B19]/80 via-[#060B19]/30 to-transparent pointer-events-none" />
                    
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs font-mono">
                      <span className="flex items-center gap-1.5 font-medium text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        Validated Model Architect
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-700 text-cyan-300 text-[10px]">
                        AI & BI
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Skill Pill 1: Python & Scikit-Learn (Top Left) */}
              <div className="absolute -top-4 -left-4 sm:-left-6 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-[#10B981]/40 backdrop-blur-md shadow-xl flex items-center gap-2 transform -rotate-2 hover:rotate-0 transition-transform">
                <div className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  Python & Scikit-Learn
                </span>
              </div>

              {/* Floating Skill Pill 2: Power BI & DAX (Bottom Right) */}
              <div className="absolute -bottom-4 -right-3 sm:-right-6 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-[#F59E0B]/40 backdrop-blur-md shadow-xl flex items-center gap-2 transform rotate-2 hover:rotate-0 transition-transform">
                <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] animate-pulse" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  Power BI & DAX
                </span>
              </div>

              {/* Floating Skill Pill 3: FastAPI & SQL (Right Center) */}
              <div className="absolute top-1/2 -right-6 sm:-right-8 -translate-y-1/2 px-3.5 py-2 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-[#06B6D4]/40 backdrop-blur-md shadow-xl hidden sm:flex items-center gap-2 transform rotate-1 hover:rotate-0 transition-transform">
                <div className="w-2.5 h-2.5 rounded-full bg-[#06B6D4] animate-pulse" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  FastAPI & SQL
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
