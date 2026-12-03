import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATION_ITEMS, EDUCATION_ITEMS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcon';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/70 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Credentials"
          title="Education &amp; Certifications"
          description="Academic qualifications and documented training &amp; internship credentials from my resume."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Education */}
          <div className="space-y-4 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              <GraduationCap className="h-4 w-4 text-sky-500" aria-hidden="true" />
              <span>Academic Qualifications</span>
            </h3>

            {EDUCATION_ITEMS.map((edu) => (
              <div key={edu.id} className="surface-card rounded-2xl p-5 sm:p-6">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {edu.period}
                  </span>
                  <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    {edu.score}
                  </span>
                </div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                  {edu.degree}
                </h4>
                <p className="mt-1 text-sm font-medium text-sky-700 dark:text-sky-300">
                  {edu.institution}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {edu.focus}
                </p>
              </div>
            ))}
          </div>

          {/* Certifications & Training */}
          <div className="space-y-4 lg:col-span-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              <Award className="h-4 w-4 text-indigo-500" aria-hidden="true" />
              <span>Certifications &amp; Training</span>
            </h3>

            {CERTIFICATION_ITEMS.map((cert) => (
              <div key={cert.id} className="surface-card rounded-2xl p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
                    {cert.id.includes('aws') ? (
                      <TechIcon name="aws" className="h-5 w-5" />
                    ) : (
                      <Award className="h-4 w-4 text-sky-500" aria-hidden="true" />
                    )}
                  </span>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                    {cert.category}
                  </span>
                </div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h4>
                <p className="mt-0.5 text-xs font-medium text-sky-700 dark:text-sky-300">
                  {cert.issuer}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {cert.note}
                </p>
                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
                  >
                    Verify Credential
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
