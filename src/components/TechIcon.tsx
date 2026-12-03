import type { TechIconKey } from '../data/types';

interface TechIconProps {
  name: TechIconKey;
  className?: string;
}

/**
 * Lightweight, crisp inline SVG badges for DevOps, Cloud, Security, and Programming tools.
 */
export function TechIcon({ name, className = 'h-5 w-5' }: TechIconProps) {
  switch (name) {
    case 'azure':
    case 'azure-devops':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M13.2 3L4.5 18.8h5.2L15.8 7.5 13.2 3z" fill="#38BDF8" />
          <path d="M14.5 9.2L10.3 18.8H20l-5.5-9.6z" fill="#0284C7" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 15.5c4.2 3.2 9.8 3.2 14 0" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
          <path d="M17.5 14l2.2 1.2-1.1 2.2" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 11.5L9 6h1.5l2.5 5.5M7.3 10h4.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14.5 6l1.3 5.5L17.2 7l1.3 4.5L19.8 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="9" width="3.2" height="3" rx="0.5" fill="#38BDF8" />
          <rect x="8" y="9" width="3.2" height="3" rx="0.5" fill="#38BDF8" />
          <rect x="12" y="9" width="3.2" height="3" rx="0.5" fill="#38BDF8" />
          <rect x="8" y="5.3" width="3.2" height="3" rx="0.5" fill="#38BDF8" />
          <rect x="12" y="5.3" width="3.2" height="3" rx="0.5" fill="#38BDF8" />
          <path d="M2.5 13.5h15.2c1.2 0 2.3-.7 3-1.7.7.4 1.3.4 1.8.2-.4 3.8-3.4 6.5-8.7 6.5-6.2 0-10.3-2.4-11.3-5z" fill="#0EA5E9" />
        </svg>
      );
    case 'kubernetes':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon points="12,2.5 20,7 20,17 12,21.5 4,17 4,7" stroke="#3B82F6" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="2.5" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M12 5.5v4M12 14.5v4M6.5 9l3.5 2M14 13l3.5 2M17.5 9L14 11M10 13l-3.5 2" stroke="#60A5FA" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'jenkins':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#EF4444" strokeWidth="1.8" />
          <path d="M9 10.5c0-1.8 1.3-3 3-3s3 1.2 3 3c0 1.4-.8 2.4-1.5 3.1l-.5 2.9h-2l-.5-2.9C9.8 12.9 9 11.9 9 10.5z" fill="#F87171" />
          <path d="M9 18.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'github-actions':
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="7" cy="6.5" r="2.2" stroke="#38BDF8" strokeWidth="1.8" />
          <circle cx="17" cy="9.5" r="2.2" stroke="#818CF8" strokeWidth="1.8" />
          <circle cx="7" cy="17.5" r="2.2" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M7 8.7v6.6M9.2 7.2c3.5.3 5.5 1 6.4 1.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'gitlab':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 20.5L4 14l2.2-8.5L9 11h6l2.8-5.5L20 14l-8 6.5z" stroke="#FB923C" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case 'terraform':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 5l5.5 3.2v6.3L4 11.3V5z" fill="#818CF8" />
          <path d="M10.5 8.7l5.5 3.2v6.3l-5.5-3.2V8.7z" fill="#6366F1" />
          <path d="M17 5l4 2.3v5.4L17 10.4V5z" fill="#A5B4FC" />
        </svg>
      );
    case 'ansible':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 6.8l4.2 10.4-5.4-4-2.8 4L12 6.8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7.5 9.5L10.5 12l-3 2.5M12.5 14.5H16.5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'nginx':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" stroke="#10B981" strokeWidth="1.8" />
          <path d="M8.5 15.5V8.5l7 7V8.5" stroke="#10B981" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sonarqube':
    case 'trivy':
    case 'gitleaks':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3l7.5 3.2v5.4c0 4.6-3.1 8.1-7.5 9.4-4.4-1.3-7.5-4.8-7.5-9.4V6.2L12 3z" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M9 12.2l2 2 4-4.2" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'bash':
    case 'maven':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M7 10l2.5 2L7 14M11.5 14H15" stroke="#818CF8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'python':
    case 'django':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5c-3 0-3.5 1.4-3.5 2.8v2h3.8v.8H6.8C5 9.1 3.8 10.5 3.8 12.6c0 2.1 1.1 3.4 2.8 3.4h1.5v-1.8c0-1.6 1.3-2.9 3-2.9h4c1.4 0 2.4-1 2.4-2.4V6.3c0-1.5-1.2-2.8-3.5-2.8H12z" stroke="#38BDF8" strokeWidth="1.6" />
          <path d="M12 20.5c3 0 3.5-1.4 3.5-2.8v-2h-3.8v-.8h5.5c1.8 0 3-1.4 3-3.5 0-2.1-1.1-3.4-2.8-3.4h-1.5v1.8c0 1.6-1.3 2.9-3 2.9h-4c-1.4 0-2.4 1-2.4 2.4v2.6c0 1.5 1.2 2.8 3.5 2.8H12z" stroke="#FACC15" strokeWidth="1.6" />
        </svg>
      );
    case 'postgresql':
    case 'redis':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="#60A5FA" strokeWidth="1.7" />
          <path d="M5 6.5v11c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-11" stroke="#60A5FA" strokeWidth="1.7" />
          <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" stroke="#60A5FA" strokeWidth="1.5" />
        </svg>
      );
  }
}
