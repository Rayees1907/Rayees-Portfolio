import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Interview Opportunity — DevOps / Cloud / IT Support');
  const [message, setMessage] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string | null>(null);

  const hasRemoteEndpoint = Boolean(PROFILE.contactEndpoint);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setFeedback(`Copy failed—please email directly at ${PROFILE.email}`);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFeedback(null);

    if (hasRemoteEndpoint && PROFILE.contactEndpoint) {
      setSubmitState('submitting');
      try {
        const res = await fetch(PROFILE.contactEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email: senderEmail, subject, message }),
        });
        if (!res.ok) {
          throw new Error(`Server responded with status ${res.status}`);
        }
        setSubmitState('sent');
        setFeedback('Your message was delivered via the configured contact service.');
        setName('');
        setSenderEmail('');
        setMessage('');
      } catch (err) {
        setSubmitState('error');
        setFeedback(
          err instanceof Error
            ? `Delivery failed (${err.message}). Please use the direct email link instead.`
            : 'Delivery failed. Please use the direct email link instead.',
        );
      }
      return;
    }

    // Honest static fallback: opens the user's real email client with pre-filled details.
    const bodyLines = [
      name ? `From: ${name}` : '',
      senderEmail ? `Reply-To: ${senderEmail}` : '',
      '',
      message,
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject || 'Portfolio Inquiry',
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoUrl;
    setFeedback(
      `Opened your default email app addressed to ${PROFILE.email}. If no email app opened, copy the email address on the left.`,
    );
  }

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 py-16 dark:border-slate-800/70 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Contact &amp; Hiring"
          title="Let’s Connect"
          description="Available for entry-level DevOps, Cloud, Linux/System Administration, Infrastructure, Technical/IT Support, Junior SRE, and Associate Software opportunities."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="surface-card rounded-2xl p-5 sm:p-6">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Direct Channels
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {PROFILE.availabilityDetail}
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-sky-500" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Email
                      </span>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate text-sm font-medium text-slate-900 hover:text-sky-600 dark:text-slate-100 dark:hover:text-sky-300"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 transition-colors hover:border-sky-500/40 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-4 w-4 shrink-0 text-sky-500" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        LinkedIn
                      </span>
                      <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {PROFILE.linkedinHandle}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 transition-colors hover:border-sky-500/40 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-4 w-4 shrink-0 text-sky-500" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        GitHub
                      </span>
                      <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                        {PROFILE.githubHandle}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-900/60">
                  <MapPin className="h-4 w-4 shrink-0 text-sky-500" aria-hidden="true" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Location
                    </span>
                    <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {PROFILE.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-200/70 pt-4 dark:border-slate-800">
                <a
                  href={PROFILE.resumePdfPath}
                  download="Syed_Mohammad_Rayees_Resume.pdf"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Functional Email Composer / Optional Form Endpoint */}
          <div className="surface-card rounded-2xl p-5 sm:p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Compose Message
                </h3>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {hasRemoteEndpoint
                    ? 'Submits directly via the configured form endpoint.'
                    : 'Drafts a pre-filled email in your mail client—no fake submission claims.'}
                </p>
              </div>
              <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                {hasRemoteEndpoint ? 'API Connected' : 'Direct Mailto Draft'}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or Hiring Manager"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-100"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, team context, or interview scheduling availability..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-100"
                />
              </div>

              {feedback && (
                <p
                  role="status"
                  className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                    submitState === 'error'
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                      : 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300'
                  }`}
                >
                  {feedback}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {hasRemoteEndpoint
                      ? submitState === 'submitting'
                        ? 'Sending...'
                        : 'Send Message'
                      : 'Open in Email Client'}
                  </span>
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-xs font-medium text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-300"
                >
                  Or email {PROFILE.email} directly
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
