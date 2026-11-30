import React, { useState } from 'react'
import {
  Github,
  Maximize2,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react'
import { portfolioData, ProjectCategory, ProjectItem } from '../data/portfolioData'
import { ArchitectureBlueprintCard } from './ArchitectureBlueprintCard'
import { CaseStudyModal } from './CaseStudyModal'

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Projects')
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null)

  const categories: { label: ProjectCategory; count: number }[] = [
    { label: 'All Projects', count: portfolioData.projects.length },
    {
      label: 'AI & ML Deployment',
      count: portfolioData.projects.filter((p) => p.category === 'AI & ML Deployment').length,
    },
    {
      label: 'Power BI & BI',
      count: portfolioData.projects.filter((p) => p.category === 'Power BI & BI').length,
    },
    {
      label: 'Data Analysis & Excel',
      count: portfolioData.projects.filter((p) => p.category === 'Data Analysis & Excel').length,
    },
  ]

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === selectedCategory)

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Production Work & Applied Analytics</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Projects
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base mt-2 max-w-xl">
              From end-to-end Machine Learning pipelines with FastAPI inference to high-impact executive Business Intelligence dashboards and financial modeling.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            {categories.map((cat) => (
              <button
                key={cat.label}
                onClick={() => setSelectedCategory(cat.label)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                  selectedCategory === cat.label
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm border border-slate-200/60 dark:border-slate-700'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.2 rounded-full font-mono ${
                    selectedCategory === cat.label
                      ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Responsive Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const isCyan = project.accent === 'cyan'
            const isTeal = project.accent === 'teal'
            
            const accentBadgeBg = isCyan
              ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20'
              : isTeal
              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
              : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'

            const hoverBorder = isCyan
              ? 'hover:border-cyan-500/50'
              : isTeal
              ? 'hover:border-emerald-500/50'
              : 'hover:border-amber-500/50'

            return (
              <div
                key={project.id}
                className={`group flex flex-col rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${hoverBorder}`}
              >
                {/* Visual Area (16:9 Aspect Video) */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950 border-b border-slate-200 dark:border-slate-800/80">
                  {project.isArchitectureBlueprint ? (
                    <ArchitectureBlueprintCard />
                  ) : (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}

                  {/* Category Pill Tag Overlay */}
                  <div className="absolute top-3 left-3 z-10">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-md shadow-sm ${accentBadgeBg}`}
                    >
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    {/* Project Title */}
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-cyan-500 transition-colors">
                      {project.title}
                    </h3>

                    {/* KPI Badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.kpis.map((kpi, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60"
                        >
                          {kpi}
                        </span>
                      ))}
                    </div>

                    {/* Project Short Details */}
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                      {project.details}
                    </p>
                  </div>

                  {/* Tech Stack & Card Buttons */}
                  <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800/60">
                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        onClick={() => setActiveModalProject(project)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 transition-all shadow-sm"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-cyan-500" />
                        <span>Case Study</span>
                      </button>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-800 dark:border-slate-700 transition-all shadow-sm"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3 h-3 text-slate-400" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>

      {/* Interactive Case Study Modal */}
      <CaseStudyModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  )
}
