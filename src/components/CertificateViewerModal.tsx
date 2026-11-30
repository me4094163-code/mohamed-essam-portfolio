import React, { useEffect } from 'react'
import {
  X,
  ExternalLink,
  Download,
  Calendar,
  ShieldCheck,
  CheckCircle2,
  Award,
} from 'lucide-react'
import { CertificationItem } from '../data/portfolioData'

interface CertificateViewerModalProps {
  cert: CertificationItem | null
  onClose: () => void
}

export const CertificateViewerModal: React.FC<CertificateViewerModalProps> = ({
  cert,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  if (!cert) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#060B19]/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#060B19] rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden z-10 my-auto flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-900/70 backdrop-blur-sm sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 truncate max-w-[200px] sm:max-w-md">
              {cert.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {cert.localFile && (
              <a
                href={cert.localFile}
                download
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-300 dark:border-slate-700 shadow-sm"
              >
                <Download className="w-3.5 h-3.5 text-cyan-500" />
                <span>Download</span>
              </a>
            )}

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          
          {/* Metadata Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Issuer</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5 truncate">
                {cert.issuer}
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Issue Date</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-amber-500" />
                <span>{cert.date}</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Metric / Grade</div>
              <div className="text-xs sm:text-sm font-bold text-cyan-600 dark:text-cyan-400 mt-0.5 truncate">
                {cert.hoursOrGrade || cert.credentialId || 'Accredited'}
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
              <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Status</div>
              <div className="text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified</span>
              </div>
            </div>
          </div>

          {/* Certificate Embed / Viewer */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 overflow-hidden flex items-center justify-center min-h-[480px]">
            {cert.localFile && cert.fileType === 'pdf' ? (
              <iframe
                src={`${cert.localFile}#view=FitH`}
                title={cert.title}
                className="w-full h-[540px] border-0"
              />
            ) : cert.localFile && cert.fileType === 'image' ? (
              <div className="p-4 flex items-center justify-center w-full">
                <img
                  src={cert.localFile}
                  alt={cert.title}
                  className="max-h-[520px] max-w-full rounded-lg shadow-lg object-contain"
                />
              </div>
            ) : (
              /* High-Contrast Official Credential Verification Card (e.g. Udemy Master Data Analysis Diploma) */
              <div className="p-8 sm:p-12 text-center max-w-lg space-y-5">
                <div className="w-16 h-16 rounded-3xl bg-amber-500/10 border border-amber-500/30 text-amber-500 flex items-center justify-center mx-auto shadow-lg shadow-amber-500/10">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    Official Udemy Verified Credential
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-3 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
                    Issued by <strong>{cert.issuer}</strong> ({cert.hoursOrGrade || cert.date}).
                    This credential is authenticated directly on Udemy's verification portal.
                  </p>
                </div>

                {cert.verifyUrl && (
                  <div className="pt-2">
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/25 transition-all text-sm"
                    >
                      <span>Verify on Udemy Portal</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-900/70">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            Close (Esc)
          </button>

          <div className="flex items-center gap-2">
            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
              >
                <span>External Link</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {cert.localFile && (
              <a
                href={cert.localFile}
                download
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 border border-slate-700 transition-all shadow-sm"
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                <span>Download Certificate</span>
              </a>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
