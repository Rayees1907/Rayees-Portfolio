import { GraduationCap, Lightbulb, Wrench } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/70 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="About Me"
          title="Bridging Infrastructure Operations & Software Delivery"
          description="Clear summary of who I am, the practical problems I work on, and where I am actively growing."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-4 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4">
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    Currently Learning
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                    {ABOUT_CONTENT.currentlyLearningNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-6">
            {ABOUT_CONTENT.problemSolvingFocus.map((item, idx) => (
              <div key={item.title} className="surface-card rounded-2xl p-5">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400">
                  {idx % 2 === 0 ? (
                    <Wrench className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  )}
                </div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
