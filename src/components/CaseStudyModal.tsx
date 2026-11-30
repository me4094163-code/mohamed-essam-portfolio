import React, { useState } from 'react'
import {
  X,
  ExternalLink,
  Github,
  Layers,
} from 'lucide-react'
import { ProjectItem } from '../data/portfolioData'
import { ArchitectureBlueprintCard } from './ArchitectureBlueprintCard'

interface CaseStudyModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  if (!project) return null

  const isBankLoan = project.id === 'bank-loan-approval'
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0)

  const galleryLabels = [
    'Approved Prediction (93.31% Confidence)',
    'Rejected Prediction (85.77% Confidence)',
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#060B19]/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#060B19] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-10 my-auto flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50 backdrop-blur-sm sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                project.accent === 'cyan'
                  ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20'
                  : project.accent === 'teal'
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                  : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
              }`}
            >
              {project.category}
            </span>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 hidden sm:inline">
              Verified Case Study
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          
          {/* Title */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {project.title}
            </h3>
          </div>

          {/* Media / Gallery Area */}
          <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
            {project.isArchitectureBlueprint ? (
              <ArchitectureBlueprintCard />
            ) : isBankLoan && project.gallery && project.gallery.length > 1 ? (
              <div className="flex flex-col">
                {/* Switcher Controls */}
                <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-300">
                      Scenario View:
                    </span>
                    <div className="flex rounded-lg p-0.5 bg-slate-800 border border-slate-700">
                      <button
                        onClick={() => setActiveGalleryIndex(0)}
                        className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                          activeGalleryIndex === 0
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Approved (93.31%)
                      </button>
                      <button
                        onClick={() => setActiveGalleryIndex(1)}
                        className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                          activeGalleryIndex === 1
                            ? 'bg-rose-600 text-white shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Rejected (85.77%)
                      </button>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                    {galleryLabels[activeGalleryIndex]}
                  </span>
                </div>

                {/* Displayed Image */}
                <div className="aspect-video w-full bg-slate-950 flex items-center justify-center relative">
                  <img
                    src={project.gallery[activeGalleryIndex]}
                    alt={galleryLabels[activeGalleryIndex]}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            ) : project.image ? (
              <div className="aspect-video w-full bg-slate-950 flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain"
                />
              </div>
            ) : null}
          </div>

          {/* Key Metrics Grid */}
          {project.metrics && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {project.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800"
                >
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {metric.label}
                  </div>
                  <div className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-1">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Details & Architecture Highlights */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-500" />
              Project Breakdown & Methodology
            </h4>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              {project.details}
            </p>
          </div>

          {/* Tech Stack Pills */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Technologies & Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-900/70">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            Close
          </button>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-700 shadow-sm transition-all"
          >
            <Github className="w-4 h-4" />
            <span>View Source Repository</span>
            <ExternalLink className="w-3.5 h-3.5 ml-1 text-slate-400" />
          </a>
        </div>
      </div>
    </div>
  )
}
