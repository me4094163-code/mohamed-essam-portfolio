import React from 'react'
import { Code2, Brain, BarChart3, CloudCog, Sparkles, CheckCircle2 } from 'lucide-react'
import { portfolioData, SkillGroup } from '../data/portfolioData'

export const SkillsMatrix: React.FC = () => {
  const { skillGroups } = portfolioData

  const getDomainIcon = (category: string) => {
    switch (category) {
      case 'Programming & Querying':
        return <Code2 className="w-5 h-5 text-emerald-400" />
      case 'Machine Learning & AI':
        return <Brain className="w-5 h-5 text-cyan-400" />
      case 'BI & Data Visualization':
        return <BarChart3 className="w-5 h-5 text-amber-400" />
      case 'Deployment & DevOps':
        return <CloudCog className="w-5 h-5 text-cyan-400" />
      default:
        return <Sparkles className="w-5 h-5 text-cyan-400" />
    }
  }

  const getAccentBorder = (accent: 'cyan' | 'teal' | 'amber') => {
    switch (accent) {
      case 'cyan':
        return 'border-cyan-500/20 hover:border-cyan-500/50 shadow-cyan-500/5'
      case 'teal':
        return 'border-emerald-500/20 hover:border-emerald-500/50 shadow-emerald-500/5'
      case 'amber':
        return 'border-amber-500/20 hover:border-amber-500/50 shadow-amber-500/5'
    }
  }

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Technical Skills Matrix
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base mt-2">
            A comprehensive breakdown of core languages, machine learning frameworks, BI visualization suites, and deployment tools engineered for high-performance delivery.
          </p>
        </div>

        {/* 4 Domain Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillGroups.map((group: SkillGroup) => {
            const borderStyle = getAccentBorder(group.accent)
            const isCyan = group.accent === 'cyan'
            const isTeal = group.accent === 'teal'
            
            const pillHover = isCyan
              ? 'hover:bg-cyan-500/10 hover:text-cyan-500 hover:border-cyan-500/30'
              : isTeal
              ? 'hover:bg-emerald-500/10 hover:text-emerald-500 hover:border-emerald-500/30'
              : 'hover:bg-amber-500/10 hover:text-amber-500 hover:border-amber-500/30'

            return (
              <div
                key={group.category}
                className={`p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/60 border ${borderStyle} transition-all duration-300 hover:-translate-y-1 shadow-lg flex flex-col justify-between`}
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                      {getDomainIcon(group.category)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {group.category}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Skills & Tools Cluster */}
                  <div className="space-y-5">
                    {group.skills.map((sub) => (
                      <div key={sub.name} className="space-y-2">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                          <span>{sub.name}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {sub.tools.map((tool) => (
                            <span
                              key={tool}
                              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60 transition-colors ${pillHover}`}
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Spec Footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Domain Verified</span>
                  <span className="text-emerald-500 font-semibold">Production Ready</span>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
