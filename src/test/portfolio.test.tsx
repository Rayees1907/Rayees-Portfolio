import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolio';

describe('Syed Mohammad Rayees Portfolio', () => {
  it('renders verified resume identity, headline, and target contact links', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: PROFILE.fullName }),
    ).toBeInTheDocument();
    expect(screen.getByText(PROFILE.headline)).toBeInTheDocument();
    expect(screen.getAllByText(PROFILE.email).length).toBeGreaterThan(0);
    expect(screen.getAllByText(PROFILE.githubHandle).length).toBeGreaterThan(0);
    expect(screen.getAllByText(PROFILE.linkedinHandle).length).toBeGreaterThan(0);
  });

  it('clearly distinguishes practical DevOps skills from currently learning Python and Django without fake percentages', () => {
    render(<App />);

    const learningBadges = screen.getAllByText('Currently Learning');
    expect(learningBadges.length).toBeGreaterThanOrEqual(2);

    // Ensure no arbitrary skill percentage bars exist in skills section
    const skillsSection = document.getElementById('skills');
    expect(skillsSection).not.toBeNull();
    expect(skillsSection?.textContent).not.toMatch(/90%|95%|99%/);

    // Filter to Currently Learning tab and confirm Python & Django appear
    const learningTab = within(skillsSection!).getByRole('tab', {
      name: /Currently Learning/i,
    });
    fireEvent.click(learningTab);
    expect(within(skillsSection!).getByText('Python')).toBeInTheDocument();
    expect(within(skillsSection!).getByText('Django')).toBeInTheDocument();
  });

  it('displays documented internship, education, and certifications accurately', () => {
    render(<App />);

    expect(screen.getByText('DevOps Engineer Intern')).toBeInTheDocument();
    expect(screen.getAllByText(/AKHM Software Solutions Pvt\. Ltd\./i).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('heading', { name: /Master of Computer Applications \(MCA\)/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Bachelor of Science \(B\.Sc\.\) in Computer Science/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /AWS Solutions Architect – Associate Training/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /DevOps Engineer Internship Certificate/i }),
    ).toBeInTheDocument();
  });

  it('marks the AI-agent technical workflow clearly as illustrative/simulated and supports stepping', () => {
    render(<App />);

    expect(
      screen.getByText(/Illustrative Workflow · Simulated Execution/i),
    ).toBeInTheDocument();

    const stepBtn = screen.getByRole('button', { name: /Advance to next pipeline stage/i });
    fireEvent.click(stepBtn);
    expect(screen.getByText(/Stage 02 of 07/i)).toBeInTheDocument();

    // Switch scenario
    const azureTab = screen.getByRole('tab', { name: /Azure 3-Tier Delivery/i });
    fireEvent.click(azureTab);
    expect(screen.getByText(/Stage 01 of 05/i)).toBeInTheDocument();
  });

  it('opens interactive project case study modal with clickable architecture diagram', () => {
    render(<App />);

    const caseStudyButtons = screen.getAllByRole('button', {
      name: /View Case Study & Diagram/i,
    });
    expect(caseStudyButtons.length).toBe(PROJECTS.length);

    fireEvent.click(caseStudyButtons[0]);

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/Plain-Language Overview/i)).toBeInTheDocument();
    expect(within(dialog).getByText(/Interactive Architecture Diagram/i)).toBeInTheDocument();

    // Click another node inside the diagram
    const nginxNode = within(dialog).getByRole('button', { name: /Nginx Proxy/i });
    fireEvent.click(nginxNode);
    expect(
      within(dialog).getByText(/Routes external HTTP requests cleanly/i),
    ).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: /Close case study/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('toggles theme cleanly between dark and light mode', () => {
    render(<App />);
    const root = document.documentElement;
    expect(root.classList.contains('dark')).toBe(true);

    const toggle = screen.getByRole('button', { name: /Switch to light theme/i });
    fireEvent.click(toggle);
    expect(root.classList.contains('dark')).toBe(false);
  });

  it('opens and closes the printable resume modal', () => {
    render(<App />);

    const resumeBtn = screen.getByRole('button', { name: /Resume View/i });
    fireEvent.click(resumeBtn);

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/Resume Summary/i)).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /Download PDF/i })).toHaveAttribute(
      'href',
      PROFILE.resumePdfPath,
    );

    fireEvent.click(within(dialog).getByRole('button', { name: /Close resume preview/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('uses honest mailto compose fallback when no form backend endpoint is configured', () => {
    render(<App />);

    expect(screen.getByText(/Direct Mailto Draft/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Open in Email Client/i }),
    ).toBeInTheDocument();
  });

  it('keeps skill category count consistent with centralized data', () => {
    expect(SKILL_CATEGORIES.length).toBeGreaterThanOrEqual(8);
  });
});
