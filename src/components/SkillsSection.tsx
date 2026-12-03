import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import type { SkillProficiencyTier } from '../data/types';
import { SectionHeader } from './SectionHeader';
import { TechIcon } from './TechIcon';

type FilterMode = 'all' | SkillProficiencyTier;

const FILTERS: { id: FilterMode; label: string }[] = [
  { id: 'all', label: 'All Documented Skills' },
  { id: 'practical', label: 'Practical Experience' },
  { id: 'foundational', label: 'Training & Exposure' },
  { id: 'learning', label: 'Currently Learning' },
];

const TIER_STYLES: Record<SkillProficiencyTier, string> = {
  practical:
    'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  foundational:
    'border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  learning:
    'border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300',
};

export function SkillsSection() {
  const [filter, setFilter] = useState<FilterMode>('all');

  const visibleCategories = SKILL_CATEGORIES.map((category) => ({
    ...category,
    items:
      filter === 'all'
        ? category.items
        : category.items.filter((item) => item.tier === filter),
  })).filter((category) => category.items.length > 0);

  return (
    <section
      id="skills"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/70 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Technical Capabilities"
          title="Practical Skills & Learning Transparency"
          description="Organized by infrastructure and engineering domain—explaining what I can practically execute with each tool instead of arbitrary skill percentages."
        />

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter skills by experience level"
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-sky-500/50 bg-sky-500/15 text-sky-700 dark:text-sky-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Categorized Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {visibleCategories.map((category) => (
            <div key={category.id} className="surface-card rounded-2xl p-5 sm:p-6">
              <div className="mb-4 border-b border-slate-200/70 pb-3 dark:border-slate-800/80">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {category.subtitle}
                </p>
              </div>

              <div className="space-y-3.5">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-3.5 dark:border-slate-800/70 dark:bg-slate-900/50"
                  >
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                          <TechIcon name={skill.icon} className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {skill.name}
                        </span>
                      </div>
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${TIER_STYLES[skill.tier]}`}
                      >
                        {skill.tierLabel}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {skill.capability}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
