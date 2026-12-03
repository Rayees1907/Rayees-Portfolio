import { CheckCircle2, Circle, Loader2, Pause, Play, RotateCcw, SkipForward, Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PIPELINE_SCENARIOS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORY_COLOR: Record<string, string> = {
  source: 'border-slate-300 dark:border-slate-700',
  ci: 'border-sky-500/40',
  security: 'border-indigo-500/40',
  container: 'border-cyan-500/40',
  infra: 'border-blue-500/40',
  runtime: 'border-emerald-500/40',
};

export function AgentPipelineVisualizer() {
  const [scenarioId, setScenarioId] = useState(PIPELINE_SCENARIOS[0].id);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const scenario =
    PIPELINE_SCENARIOS.find((s) => s.id === scenarioId) ?? PIPELINE_SCENARIOS[0];
  const stages = scenario.stages;
  const clampedIndex = Math.min(activeIndex, stages.length - 1);
  const activeStage = stages[clampedIndex];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      setIsPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isPlaying, stages.length]);

  function handleSelectScenario(id: string) {
    setScenarioId(id);
    setActiveIndex(0);
  }

  return (
    <section
      id="pipeline"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/70 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Technical Workflow Visualizer"
          title="How Code Moves from Commit to Cloud Infrastructure"
          description="An AI-agent-inspired interactive simulation demonstrating how tools from my resume work together across CI/CD, DevSecOps checks, Docker packaging, and Azure deployment."
        />

        <div className="glass-panel overflow-hidden rounded-2xl shadow-xl shadow-slate-950/5 dark:shadow-black/30">
          {/* Top Bar: Disclaimer + Scenario Switcher + Playback Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/60 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Illustrative Workflow · Simulated Execution
              </span>
              <div role="tablist" aria-label="Pipeline scenario selector" className="flex gap-1.5">
                {PIPELINE_SCENARIOS.map((item) => {
                  const selected = item.id === scenario.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleSelectScenario(item.id)}
                      className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                        selected
                          ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                          : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                aria-label={isPlaying ? 'Pause workflow simulation' : 'Play workflow simulation'}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIndex((prev) => (prev + 1) % stages.length);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                aria-label="Advance to next pipeline stage"
              >
                <SkipForward className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Step</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIndex(0);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                aria-label="Reset workflow to first stage"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <p className="mb-5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                {scenario.badge}:
              </strong>{' '}
              {scenario.description}
            </p>

            {/* Stage Nodes Pipeline */}
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-7">
              {stages.map((stage, idx) => {
                const status =
                  idx < clampedIndex ? 'passed' : idx === clampedIndex ? 'running' : 'queued';
                const isSelected = idx === clampedIndex;

                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveIndex(idx);
                    }}
                    className={`group relative flex flex-col justify-between rounded-xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-sky-500 bg-sky-500/10 ring-1 ring-sky-500/40'
                        : `${CATEGORY_COLOR[stage.category]} bg-white/80 hover:border-slate-400 dark:bg-slate-900/70 dark:hover:border-slate-600`
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between gap-1">
                      <span className="font-mono text-[10px] text-slate-400">
                        0{idx + 1}
                      </span>
                      {status === 'passed' && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" aria-label="Stage passed" />
                      )}
                      {status === 'running' && (
                        <Loader2
                          className={`h-3.5 w-3.5 text-sky-500 ${isPlaying ? 'animate-spin' : ''}`}
                          aria-label="Active stage"
                        />
                      )}
                      {status === 'queued' && (
                        <Circle className="h-3.5 w-3.5 text-slate-400 dark:text-slate-600" aria-label="Queued stage" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {stage.title}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-sky-700 dark:text-sky-300">
                        {stage.tool}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Inspector + Simulated Terminal Output */}
            <div className="mt-5 grid gap-4 lg:grid-cols-12">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/60 lg:col-span-5">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    Stage 0{clampedIndex + 1} of 0{stages.length}
                  </span>
                  <span className="rounded bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] text-sky-700 dark:text-sky-300">
                    {activeStage.tool}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {activeStage.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                  {activeStage.summary}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#05070B] p-4 font-mono text-xs text-slate-200 lg:col-span-7">
                <div className="mb-2.5 flex items-center justify-between border-b border-slate-800 pb-2 text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    <span>Illustrative Runner Output</span>
                  </span>
                  <span className="text-emerald-400">status: active-step</span>
                </div>
                <div className="space-y-1.5 leading-relaxed">
                  {activeStage.terminalLines.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.startsWith('$')
                          ? 'text-sky-300'
                          : line.includes('PASSED') || line.includes('SUCCESS') || line.includes('passed')
                            ? 'text-emerald-400'
                            : 'text-slate-300'
                      }
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
