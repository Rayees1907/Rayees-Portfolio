import { ShieldCheck } from 'lucide-react';
import { WHY_HIRE_ME } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function WhyHireSection() {
  return (
    <section
      id="why-hire-me"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/70 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Value Proposition"
          title="Why Consider Me for Your Engineering or Support Team"
          description="Evidence-backed capabilities anchored directly in my internship work, projects, and academic record—no exaggerated claims."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_HIRE_ME.map((item) => (
            <div
              key={item.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-5 sm:p-6"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-md border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-sky-700 dark:text-sky-300">
                    {item.evidenceTag}
                  </span>
                  <ShieldCheck className="h-4 w-4 text-sky-500" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                  {item.description}
                </p>
              </div>
              <p className="mt-4 border-t border-slate-200/70 pt-3 font-mono text-[11px] text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                Basis: {item.linkedSource}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
