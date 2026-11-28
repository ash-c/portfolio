import { screen, within } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { expect, it } from 'vitest';
import { projects, type Project } from '../data/projects';
import { renderWithProviders } from '../testing/render';
import { ProjectDetailPage } from './ProjectDetailPage';

const renderDetail = (path: string) =>
  renderWithProviders(
    <Routes>
      <Route path="/projects" element={<h1>Projects list</h1>} />
      <Route path="/projects/:slug" element={<ProjectDetailPage />} />
    </Routes>,
    { initialEntries: [path] },
  );

const expectSecureExternalLink = (link: HTMLElement, href: string) => {
  expect(link).toHaveAttribute('href', href);
  expect(link).toHaveAttribute('target', '_blank');
  expect(link.getAttribute('rel')?.split(/\s+/)).toEqual(
    expect.arrayContaining(['noopener', 'noreferrer']),
  );
};

const getSection = (name: string) =>
  screen.getByRole('heading', { level: 2, name }).closest('section') as HTMLElement;

it('shows the APS case study in fixed sections with the demo under Description', () => {
  renderDetail('/projects/access-aps-nz');

  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  expect(screen.getByRole('heading', { level: 1, name: 'Access APS NZ' })).toBeVisible();
  expect(
    screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
  ).toEqual(['Description', 'Tech stack', 'My role']);

  const description = within(getSection('Description'));
  expect(description.getByText(/The Access Group NZ/)).toHaveTextContent(
    /file them directly with IRD/,
  );
  expectSecureExternalLink(
    description.getByRole('link', { name: 'Watch the APS NZ software demo on YouTube' }),
    'https://www.youtube.com/watch?v=yV0DkaFV2pM',
  );

  const techStack = within(getSection('Tech stack'));
  const stackSummary = techStack.getByText(/built with TypeScript/);
  for (const technology of ['TypeScript', 'React', 'serverless AWS', 'Kafka']) {
    expect(stackSummary).toHaveTextContent(technology);
  }
  expect(
    techStack.getByText(/Kafka synchronises data between the two in both directions/),
  ).toHaveTextContent(/desktop software also calls cloud APIs directly/);

  const role = within(getSection('My role'));
  expect(role.getByText(/I led the technical planning/)).toHaveTextContent(
    /approximately 30 years old/,
  );
  expect(role.getByText(/built and maintained by a team/)).toBeVisible();
  expect(
    role.getByText(/security remediation and infrastructure-as-code hardening/),
  ).toHaveTextContent(/monitor security findings for the projects I own/);
  expect(role.getByText(/AI-assisted development with Devin/)).toBeVisible();

  expect(screen.queryByRole('heading', { name: /Retrospective|Demo/ })).not.toBeInTheDocument();
  expect(screen.queryByText(/ArmorCode|SonarQube|Mend\b/)).not.toBeInTheDocument();
  expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();
});

it('returns to the projects list from the back link', async () => {
  const { user } = renderDetail('/projects/access-aps-nz');

  await user.click(screen.getByRole('link', { name: 'Back to projects' }));

  expect(screen.getByRole('heading', { level: 1, name: 'Projects list' })).toBeVisible();
});

it.each(['/projects/not-a-project', '/projects/portfolio-website'])(
  'shows a recovery link when %s has no detail page',
  async (path) => {
    const { user } = renderDetail(path);

    expect(screen.getByRole('heading', { level: 1, name: 'Project not found' })).toBeVisible();
    expect(screen.queryByText('Portfolio Website')).not.toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Back to projects' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Projects list' })).toBeVisible();
  },
);

it('shows optional link, role, and retrospectives only when provided', () => {
  const extra: Project[] = [
    {
      slug: 'full-project',
      title: 'Full Project',
      description: 'Summary',
      techStack: ['Go'],
      link: 'https://example.com/full',
      details: {
        description: ['First paragraph', 'Second paragraph'],
        techStack: ['Built with Go'],
        role: ['I built the API'],
        retrospectives: ['What I would do differently'],
        heroImage: 'custom-hero.jpg',
      },
    },
    {
      slug: 'personal-project',
      title: 'Personal Project',
      description: 'Summary',
      techStack: ['Rust'],
      details: { description: ['Intro'], techStack: ['Built with Rust'], retrospectives: [] },
    },
  ];
  const originalLength = projects.length;
  projects.push(...extra);

  try {
    const { unmount } = renderDetail('/projects/full-project');
    expect(screen.getByRole('heading', { level: 1, name: 'Full Project' })).toBeVisible();
    expect(
      screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
    ).toEqual(['Description', 'Tech stack', 'My role', 'Retrospectives']);
    expect(within(getSection('Description')).getByText('Second paragraph')).toBeVisible();
    expect(within(getSection('My role')).getByText('I built the API')).toBeVisible();
    expect(
      within(getSection('Retrospectives')).getByText('What I would do differently'),
    ).toBeVisible();
    expectSecureExternalLink(
      screen.getByRole('link', { name: 'Visit Full Project' }),
      'https://example.com/full',
    );
    unmount();

    renderDetail('/projects/personal-project');
    expect(screen.getByRole('heading', { level: 1, name: 'Personal Project' })).toBeVisible();
    expect(
      screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
    ).toEqual(['Description', 'Tech stack']);
    expect(screen.queryByRole('link', { name: /^Visit/ })).not.toBeInTheDocument();
  } finally {
    projects.splice(originalLength);
  }

  expect(projects.map(({ slug }) => slug)).toEqual(['portfolio-website', 'access-aps-nz']);
});
