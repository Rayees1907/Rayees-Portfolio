import { ArrowUpRight, BookOpen, ExternalLink, Github, GitBranch } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../data/types';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';
import { SectionHeader } from './SectionHeader';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/70 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Featured Projects &amp; Delivery Case Studies"
          title="Infrastructure &amp; CI/CD Engineering Work"
          description="Detailed architecture, deployment workflows, and security checks from my resume projects and internship delivery work—explained simply first, with interactive diagrams for technical review."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <article
              key={project.id}
              className={`surface-card flex flex-col justify-between rounded-2xl p-6 ${
                index === 2 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      project.kind === 'Project'
                        ? 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300'
                        : 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                    }`}
                  >
                    {project.kind}
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {project.period}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-sky-700 dark:text-sky-300 sm:text-sm">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.simpleSummary}
                </p>

                <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Problem Addressed
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.problemAddressed}
                  </p>
                </div>

                {/* Compact Flow Strip */}
                <div className="mt-4">
                  <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <GitBranch className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                    <span>Architecture Flow</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {project.architecture.nodes.map((node, i) => (
                      <span key={node.id} className="inline-flex items-center gap-1.5">
                        <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                          {node.label}
                        </span>
                        {i < project.architecture.nodes.length - 1 && (
                          <span className="text-slate-400" aria-hidden="true">
                            →
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Case Study &amp; Diagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-3">
                  <a
                    href={project.repoUrl ?? project.githubProfileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-300"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>{project.repoUrl ? 'Repository' : 'GitHub Profile'}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-sky-600 hover:underline dark:text-sky-400"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
