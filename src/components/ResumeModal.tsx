import { Download, Printer, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  CERTIFICATION_ITEMS,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  PROFILE,
  PROJECTS,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-[#0D121C] dark:text-slate-100 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 id="resume-modal-title" className="font-display text-xl font-bold">
              {PROFILE.fullName} — Resume Summary
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{PROFILE.headline}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>
            <a
              href={PROFILE.resumePdfPath}
              download="Syed_Mohammad_Rayees_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-lg border border-slate-200 p-1.5 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-6 text-sm">
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
            <span>{PROFILE.location}</span>
            <span>·</span>
            <a href={`mailto:${PROFILE.email}`} className="text-sky-600 dark:text-sky-400">
              {PROFILE.email}
            </a>
            <span>·</span>
            <span>{PROFILE.linkedinHandle}</span>
            <span>·</span>
            <span>{PROFILE.githubHandle}</span>
          </div>

          <div>
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Professional Summary
            </h3>
            <p className="leading-relaxed text-slate-700 dark:text-slate-300">
              {PROFILE.introSummary}
            </p>
          </div>

          <div>
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Work Experience
            </h3>
            {EXPERIENCE_ITEMS.map((exp) => (
              <div key={exp.id} className="space-y-1.5">
                <div className="flex flex-wrap justify-between gap-2 font-semibold">
                  <span>
                    {exp.role} — {exp.organization}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    {exp.location} | {exp.duration}
                  </span>
                </div>
                <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {exp.contributions.map((c, i) => (
                    <li key={i}>{c.detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Key Projects
            </h3>
            <div className="space-y-3">
              {PROJECTS.filter((p) => p.kind === 'Project').map((p) => (
                <div key={p.id}>
                  <div className="flex flex-wrap justify-between gap-2 font-semibold">
                    <span>{p.title}</span>
                    <span className="font-mono text-xs text-slate-500">{p.period}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {p.simpleSummary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Education
              </h3>
              <ul className="space-y-2 text-xs">
                {EDUCATION_ITEMS.map((e) => (
                  <li key={e.id}>
                    <div className="font-semibold">{e.degree}</div>
                    <div className="text-slate-600 dark:text-slate-400">
                      {e.institution} ({e.period}) · {e.score}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Certifications &amp; Training
              </h3>
              <ul className="space-y-2 text-xs">
                {CERTIFICATION_ITEMS.map((c) => (
                  <li key={c.id}>
                    <div className="font-semibold">{c.title}</div>
                    <div className="text-slate-600 dark:text-slate-400">{c.issuer}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
