import { Building2, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/70 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Work Experience"
          title="Professional Experience Timeline"
          description="Verified internship work clearly separated from personal projects and formal training."
        />

        <div className="relative space-y-6 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-slate-200 dark:before:bg-slate-800 md:before:left-6">
          {EXPERIENCE_ITEMS.map((exp) => (
            <article
              key={exp.id}
              className="surface-card relative ml-10 rounded-2xl p-6 md:ml-14"
            >
              {/* Timeline marker */}
              <span
                className="absolute -left-[33px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-sky-500 bg-white dark:bg-[#07090F] md:-left-[41px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
              </span>

              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-300">
                      {exp.durationBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {exp.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Building2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
                      {exp.organization}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {exp.location}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {exp.summary}
              </p>

              <ul className="mb-5 space-y-2.5">
                {exp.contributions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-slate-900 dark:text-white">
                        {item.verb}:{' '}
                      </strong>
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
