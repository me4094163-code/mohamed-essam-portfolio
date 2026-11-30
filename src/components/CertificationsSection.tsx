import React, { useState } from 'react'
import { Calendar, CheckCircle2, Sparkles, ShieldCheck, Eye } from 'lucide-react'
import { portfolioData, CertificationItem } from '../data/portfolioData'
import { CertificateViewerModal } from './CertificateViewerModal'

export const CertificationsSection: React.FC = () => {
  const { certifications } = portfolioData
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null)

  const getBorderAccent = (accent: 'cyan' | 'teal' | 'amber') => {
    switch (accent) {
      case 'cyan':
        return 'border-cyan-500/20 hover:border-cyan-500/50 shadow-cyan-500/5'
      case 'teal':
        return 'border-emerald-500/20 hover:border-emerald-500/50 shadow-emerald-500/5'
      case 'amber':
        return 'border-amber-500/20 hover:border-amber-500/50 shadow-amber-500/5'
    }
  }

  const getBadgeStyle = (accent: 'cyan' | 'teal' | 'amber') => {
    switch (accent) {
      case 'cyan':
        return 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20'
      case 'teal':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
      case 'amber':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20'
    }
  }

  return (
    <section id="certifications" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-14 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 mb-3 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>8 Accredited Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Verified Certifications & Training
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base mt-2">
            Click any certificate card to inspect the embedded official PDF/image credentials, curriculum metrics, and authentication links.
          </p>
        </div>

        {/* 8 Credentials Grid - Every card is interactive and clickable */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert) => {
            const borderStyle = getBorderAccent(cert.accent)
            const badgeStyle = getBadgeStyle(cert.accent)

            return (
              <div
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                className={`group p-5 rounded-3xl bg-white dark:bg-slate-900/60 border ${borderStyle} transition-all duration-300 hover:-translate-y-1.5 shadow-md hover:shadow-xl flex flex-col justify-between cursor-pointer select-none relative overflow-hidden`}
              >
                {/* Subtle top indicator hover */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-500 via-emerald-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Top Badge & Date */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${badgeStyle}`}>
                      Verified
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {cert.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug mb-2 line-clamp-3 group-hover:text-cyan-500 transition-colors">
                    {cert.title}
                  </h3>

                  {/* Issuer */}
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mb-3">
                    {cert.issuer}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                  {cert.hoursOrGrade && (
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      <span>{cert.hoursOrGrade}</span>
                    </div>
                  )}

                  {cert.credentialId && (
                    <div className="text-[10px] font-mono text-slate-400">
                      ID: <span className="text-slate-600 dark:text-slate-200 font-bold">{cert.credentialId}</span>
                    </div>
                  )}

                  {/* Bottom Action Hint */}
                  <div className="flex items-center justify-between pt-1 text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Credential</span>
                    </span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>

      {/* Interactive Certificate Viewer Modal */}
      <CertificateViewerModal
        cert={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  )
}
