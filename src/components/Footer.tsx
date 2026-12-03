import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 py-8 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-medium text-slate-700 dark:text-slate-300">
            {PROFILE.fullName} · {PROFILE.location}
          </p>
          <p className="mt-0.5">
            Built with React, TypeScript, Vite, Tailwind CSS &amp; Docker/Nginx deployment readiness.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-sky-600 dark:hover:text-sky-300"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-sky-600 dark:hover:text-sky-300"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1 hover:text-sky-600 dark:hover:text-sky-300"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
