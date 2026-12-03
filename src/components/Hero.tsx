import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Cloud,
  Container,
  Download,
  GitBranch,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenResumePreview: () => void;
}

export function Hero({ onOpenResumePreview }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.targetRoleAreas.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-200/80 pb-16 pt-12 dark:border-slate-800/70 sm:pb-24 sm:pt-16"
    >
      {/* Subtle architectural grid & radial spotlight */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-sky-500/12 blur-3xl dark:bg-sky-500/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-24 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Primary Identity & Recruiter Hook */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                {PROFILE.availabilityLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            <div className="mb-4 flex items-center gap-4">
              {PROFILE.photoUrl ? (
                <img
                  src={PROFILE.photoUrl}
                  alt={PROFILE.fullName}
                  className="h-14 w-14 rounded-2xl border border-slate-200 object-cover dark:border-slate-700"
                />
              ) : (
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-sky-500/30 bg-gradient-to-br from-sky-500/20 via-blue-500/15 to-indigo-500/20 font-display text-lg font-bold tracking-tight text-sky-600 dark:text-sky-300"
                  aria-hidden="true"
                >
                  {PROFILE.monogram}
                </div>
              )}
              <div>
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                  {PROFILE.fullName}
                </h1>
              </div>
            </div>

            <p className="mb-4 text-base font-semibold text-sky-700 dark:text-sky-300 sm:text-lg">
              {PROFILE.headline}
            </p>

            {/* Honest animated role-focus switcher */}
            <div className="mb-5 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200/90 bg-white/75 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/70 sm:text-sm">
              <span className="font-mono text-slate-500 dark:text-slate-400">Focus &amp; Target Areas:</span>
              <div className="relative h-6 min-w-[240px] flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.targetRoleAreas[roleIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="inline-flex items-center font-semibold text-slate-900 dark:text-sky-200"
                  >
                    {PROFILE.targetRoleAreas[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <p className="mb-7 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {PROFILE.introSummary}
            </p>

            {/* Action Buttons */}
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-500/20 transition-all hover:-translate-y-0.5 hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePdfPath}
                download="Syed_Mohammad_Rayees_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                <Download className="h-4 w-4 text-sky-500" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-100/80 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200/80 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Direct Social & Verification Links */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-600 dark:hover:text-sky-300"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.githubHandle}</span>
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-600 dark:hover:text-sky-300"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.linkedinHandle}</span>
              </a>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                ·
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-sky-600 dark:hover:text-sky-300"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={onOpenResumePreview}
                className="text-sky-600 underline decoration-sky-500/40 underline-offset-4 hover:text-sky-500 dark:text-sky-400"
              >
                Quick Resume Sheet
              </button>
            </div>
          </div>

          {/* Animated Infrastructure Topology Backdrop Card */}
          <div className="lg:col-span-5">
            <div className="glass-panel relative overflow-hidden rounded-2xl p-5 shadow-xl shadow-slate-950/10 dark:shadow-black/40">
              <div className="mb-4 flex items-center justify-between border-b border-slate-200/70 pb-3 dark:border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-400" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Infrastructure Stack Map
                  </span>
                </div>
                <span className="rounded-md bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-600 dark:text-sky-300">
                  Conceptual View
                </span>
              </div>

              {/* SVG Node Topology */}
              <div className="relative">
                <svg
                  viewBox="0 0 380 260"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Conceptual infrastructure topology showing GitHub webhooks, Jenkins and GitHub Actions CI/CD, security scanning, Docker containers, Nginx reverse proxy, and Azure Virtual Machines"
                >
                  {/* Animated Connections */}
                  <line x1="85" y1="54" x2="190" y2="54" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.8" className="animate-packet" />
                  <line x1="190" y1="54" x2="295" y2="54" stroke="#818CF8" strokeOpacity="0.45" strokeWidth="1.8" className="animate-packet" />
                  <line x1="295" y1="54" x2="295" y2="132" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.8" className="animate-packet" />
                  <line x1="295" y1="132" x2="190" y2="132" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.8" className="animate-packet" />
                  <line x1="190" y1="132" x2="85" y2="132" stroke="#34D399" strokeOpacity="0.45" strokeWidth="1.8" className="animate-packet" />
                  <line x1="85" y1="132" x2="190" y2="208" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="1.8" className="animate-packet" />
                  <line x1="190" y1="132" x2="190" y2="208" stroke="#818CF8" strokeOpacity="0.4" strokeWidth="1.8" className="animate-packet" />

                  {/* Node 1: GitHub */}
                  <g transform="translate(25, 28)">
                    <rect width="120" height="52" rx="10" className="fill-slate-100 stroke-slate-300 dark:fill-slate-900/95 dark:stroke-slate-700" strokeWidth="1.2" />
                    <text x="14" y="23" className="fill-slate-900 font-mono text-[10px] font-semibold dark:fill-slate-100">Git &amp; Webhooks</text>
                    <text x="14" y="39" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">GitHub Source</text>
                  </g>

                  {/* Node 2: CI/CD */}
                  <g transform="translate(135, 28)">
                    <rect width="110" height="52" rx="10" className="fill-slate-100 stroke-sky-500/40 dark:fill-slate-900/95 dark:stroke-sky-500/40" strokeWidth="1.2" />
                    <text x="14" y="23" className="fill-sky-700 font-mono text-[10px] font-semibold dark:fill-sky-300">CI/CD Engine</text>
                    <text x="14" y="39" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">Jenkins / Actions</text>
                  </g>

                  {/* Node 3: Security */}
                  <g transform="translate(245, 28)">
                    <rect width="115" height="52" rx="10" className="fill-slate-100 stroke-indigo-500/40 dark:fill-slate-900/95 dark:stroke-indigo-500/40" strokeWidth="1.2" />
                    <text x="12" y="23" className="fill-indigo-700 font-mono text-[10px] font-semibold dark:fill-indigo-300">DevSecOps</text>
                    <text x="12" y="39" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">Sonar · Trivy · Leaks</text>
                  </g>

                  {/* Node 4: Containers */}
                  <g transform="translate(235, 106)">
                    <rect width="125" height="52" rx="10" className="fill-slate-100 stroke-sky-500/40 dark:fill-slate-900/95 dark:stroke-sky-500/40" strokeWidth="1.2" />
                    <text x="14" y="23" className="fill-sky-700 font-mono text-[10px] font-semibold dark:fill-sky-300">Docker Stack</text>
                    <text x="14" y="39" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">Compose &amp; Hub</text>
                  </g>

                  {/* Node 5: Nginx */}
                  <g transform="translate(130, 106)">
                    <rect width="98" height="52" rx="10" className="fill-slate-100 stroke-emerald-500/40 dark:fill-slate-900/95 dark:stroke-emerald-500/40" strokeWidth="1.2" />
                    <text x="12" y="23" className="fill-emerald-700 font-mono text-[10px] font-semibold dark:fill-emerald-300">Nginx</text>
                    <text x="12" y="39" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">Proxy &amp; LB</text>
                  </g>

                  {/* Node 6: Linux & VNet */}
                  <g transform="translate(25, 106)">
                    <rect width="98" height="52" rx="10" className="fill-slate-100 stroke-slate-300 dark:fill-slate-900/95 dark:stroke-slate-700" strokeWidth="1.2" />
                    <text x="12" y="23" className="fill-slate-900 font-mono text-[10px] font-semibold dark:fill-slate-100">Azure VNet</text>
                    <text x="12" y="39" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">Linux VMs</text>
                  </g>

                  {/* Node 7: Data & Cloud Storage */}
                  <g transform="translate(95, 184)">
                    <rect width="190" height="52" rx="10" className="fill-slate-100 stroke-slate-300 dark:fill-slate-900/95 dark:stroke-slate-700" strokeWidth="1.2" />
                    <text x="16" y="23" className="fill-slate-900 font-mono text-[10px] font-semibold dark:fill-slate-100">PostgreSQL · Redis · Blob</text>
                    <text x="16" y="39" className="fill-slate-500 font-mono text-[9px] dark:fill-slate-400">3-Tier Data &amp; Caching Layer</text>
                  </g>
                </svg>
              </div>

              <div className="mt-3 grid grid-cols-5 gap-1.5 border-t border-slate-200/70 pt-3 text-center dark:border-slate-800/80">
                {[
                  { icon: GitBranch, label: 'CI/CD' },
                  { icon: ShieldCheck, label: 'SecOps' },
                  { icon: Container, label: 'Docker' },
                  { icon: Cloud, label: 'Azure/AWS' },
                  { icon: Server, label: 'Linux' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1 rounded-lg bg-slate-100/70 py-1.5 dark:bg-slate-900/60">
                    <Icon className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                    <span className="font-mono text-[10px] text-slate-600 dark:text-slate-400">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
