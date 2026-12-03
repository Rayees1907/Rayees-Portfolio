import { BookOpen, Briefcase, CheckCircle2, Compass, Download, Shield } from 'lucide-react';
import { PROFILE, RECRUITER_HIGHLIGHTS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function RecruiterSnapshot() {
  return (
    <section id="overview" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="30-Second Recruiter Summary"
          title="Quick Profile Overview"
          description="Key facts, core infrastructure strengths, target entry-level roles, and current learning track—structured for fast technical and non-technical screening."
        />

        {/* Bento Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {RECRUITER_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.label}
                  </span>
                  {idx === 0 && <Briefcase className="h-4 w-4 text-sky-500" aria-hidden="true" />}
                  {idx === 1 && <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />}
                  {idx === 2 && <Shield className="h-4 w-4 text-indigo-500" aria-hidden="true" />}
                  {idx === 3 && <BookOpen className="h-4 w-4 text-sky-500" aria-hidden="true" />}
                </div>
                <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {item.value}
                </p>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Role Alignment + Learning Distinction Bento Row */}
        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <div className="surface-card rounded-2xl p-5 lg:col-span-8">
            <div className="mb-3 flex items-center gap-2">
              <Compass className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Entry-Level Roles Matched to My Background
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {PROFILE.targetJobTitles.map((role) => (
                <span
                  key={role}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          <div className="surface-card flex flex-col justify-between rounded-2xl border-sky-500/20 bg-gradient-to-br from-sky-500/[0.06] to-indigo-500/[0.05] p-5 lg:col-span-4">
            <div>
              <span className="inline-flex items-center rounded-md bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                Honest Skill Distinction
              </span>
              <h3 className="mt-2.5 text-sm font-semibold text-slate-900 dark:text-white">
                Infrastructure Core + Python/Django Track
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Primary hands-on strength is in DevOps, Linux, Cloud, CI/CD, and Docker. Currently learning{' '}
                <strong className="font-semibold text-slate-900 dark:text-white">Python &amp; Django</strong>{' '}
                for backend software development.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-3 pt-2">
              <a
                href={PROFILE.resumePdfPath}
                download="Syed_Mohammad_Rayees_Resume.pdf"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-500 dark:text-sky-400"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
