import React from 'react'
import {
  Briefcase,
  GraduationCap,
  Users,
  CheckCircle2,
  Calendar,
  MapPin,
  Sparkles,
  Globe,
} from 'lucide-react'
import { portfolioData, ExperienceItem } from '../data/portfolioData'

export const ExperienceSection: React.FC = () => {
  const { experience, education, softSkills, languages } = portfolioData

  const getTypeBadge = (type: ExperienceItem['type']) => {
    switch (type) {
      case 'Contract / Consulting':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
      case 'Leadership':
        return 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20'
      case 'Community':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
      default:
        return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20'
    }
  }

  return (
    <section id="experience" className="py-20 md:py-28 relative bg-slate-50/50 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 mb-3 shadow-sm">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Track Record & Leadership</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Experience, Leadership & Education
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base mt-2">
            Applied industry consulting, university AI technical leadership, and peer community mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Experience Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <Briefcase className="w-5 h-5 text-cyan-500" />
              <span>Professional & Leadership Roles</span>
            </h3>

            <div className="space-y-6">
              {experience.map((item, index) => (
                <div
                  key={index}
                  className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-md relative overflow-hidden transition-all duration-300 hover:border-slate-300 dark:hover:border-slate-700"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${getTypeBadge(
                        item.type
                      )}`}
                    >
                      {item.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.period}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-2">
                    {item.role}
                  </h4>
                  <div className="text-sm font-medium text-cyan-600 dark:text-cyan-400 mb-4 flex items-center gap-2">
                    <span>{item.organization}</span>
                    {item.location && (
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        • <MapPin className="w-3 h-3" /> {item.location}
                      </span>
                    )}
                  </div>

                  <ul className="space-y-2.5">
                    {item.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Soft Skills Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Education Card */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                <GraduationCap className="w-5 h-5 text-emerald-500" />
                <span>Academic Education</span>
              </h3>

              <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-md space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Bachelor's Program</span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {education.degree}
                </h4>
                <div className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                  {education.institution}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {education.location}
                  </span>
                  <span className="text-slate-700 dark:text-slate-300 font-semibold">
                    {education.expectedGraduation}
                  </span>
                </div>
              </div>
            </div>

            {/* Soft Skills & Leadership */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-amber-500" />
                <span>Core Competencies & Soft Skills</span>
              </h3>

              <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-md space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {softSkills.map((skill, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-2"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Languages */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                <Globe className="w-5 h-5 text-cyan-500" />
                <span>Languages</span>
              </h3>

              <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-md">
                <div className="grid grid-cols-2 gap-3">
                  {languages.map((l, index) => (
                    <div
                      key={index}
                      className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                    >
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {l.language}
                      </div>
                      <div className="text-xs text-cyan-600 dark:text-cyan-400 font-mono mt-0.5">
                        {l.level}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
