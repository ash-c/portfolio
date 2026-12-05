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

it('shows the APS case study in fixed sections with the product link under Description and the demo under My role', () => {
  renderDetail('/projects/access-aps');

  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  expect(screen.getByRole('heading', { level: 1, name: 'Access APS' })).toBeVisible();
  expect(
    screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
  ).toEqual(['Description', 'Tech stack', 'My role']);

  const description = within(getSection('Description'));
  expect(description.getByText(/practice management, tax and compliance suite/)).toHaveTextContent(
    /accounting firms in Australia and New Zealand/,
  );
  expect(description.getByText(/Access Evo/)).toHaveTextContent(/Copilot AI/);
  expectSecureExternalLink(
    description.getByRole('link', { name: 'Learn more about Access APS' }),
    'https://www.theaccessgroup.com/en-au/products/aps/',
  );
  expect(description.getAllByRole('link')).toHaveLength(1);

  const techStack = within(getSection('Tech stack'));
  const stackSummary = techStack.getByText(/built with TypeScript/);
  for (const technology of ['TypeScript', 'React', 'Serverless AWS', 'DynamoDB', 'MySQL']) {
    expect(stackSummary).toHaveTextContent(technology);
  }
  const kafka = techStack.getByText(/Kafka connects the two/);
  expect(kafka).toHaveTextContent(/both directions/);
  expect(kafka).toHaveTextContent(/desktop software also calls cloud APIs directly/);
  expect(techStack.getByText(/Devin AI, provided to us by The Access Group/)).toBeVisible();

  const role = within(getSection('My role'));
  const primaryRole = role.getByText(/primary role has been on APS NZ Tax/);
  expect(primaryRole).toHaveTextContent(/file them directly with IRD/);
  expect(primaryRole).toHaveTextContent(/reconcile their clients' tax positions/);
  expect(role.getByText(/I led the technical planning/)).toHaveTextContent(
    /approximately 30 years old/,
  );
  expect(role.getByText(/mostly on security fixes/)).toHaveTextContent(
    /infrastructure-as-code hardening/,
  );
  expect(role.queryByText(/Devin/)).not.toBeInTheDocument();
  expect(role.queryByText(/built and maintained by a team/)).not.toBeInTheDocument();
  expectSecureExternalLink(
    role.getByRole('link', { name: 'Watch the APS NZ Tax demo on YouTube' }),
    'https://www.youtube.com/watch?v=yV0DkaFV2pM',
  );

  expect(screen.queryByRole('heading', { name: /Retrospective|Demo/ })).not.toBeInTheDocument();
  expect(screen.queryByText(/ArmorCode|SonarQube|Mend\b/)).not.toBeInTheDocument();
  expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument();
});

it('returns to the projects list from the back link', async () => {
  const { user } = renderDetail('/projects/access-aps');

  await user.click(screen.getByRole('link', { name: 'Back to projects' }));

  expect(screen.getByRole('heading', { level: 1, name: 'Projects list' })).toBeVisible();
});

it('shows the portfolio with description and tech stack only', () => {
  renderDetail('/projects/portfolio-website');

  expect(screen.getByRole('heading', { level: 1, name: 'Portfolio Website' })).toBeVisible();
  expect(
    screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
  ).toEqual(['Description', 'Tech stack']);

  const description = within(getSection('Description'));
  expect(description.getByText(/single-page React application/)).toHaveTextContent(
    /deployed to Netlify/,
  );
  expect(description.getByText(/tested end to end/)).toHaveTextContent(/visual regression checks/);

  const techStack = within(getSection('Tech stack'));
  const stackSummary = techStack.getByText(/built with React 19/);
  for (const technology of ['TypeScript', 'Chakra UI 3', 'react-router-dom 7', 'webpack 5']) {
    expect(stackSummary).toHaveTextContent(technology);
  }
  expect(techStack.getByText(/Playwright for browser tests/)).toHaveTextContent(
    /Chromium, Firefox, WebKit/,
  );

  expect(screen.queryByRole('heading', { name: 'My role' })).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /^Visit/ })).not.toBeInTheDocument();
});

it('shows a recovery link when a project has no detail page', async () => {
  const { user } = renderDetail('/projects/not-a-project');

  expect(screen.getByRole('heading', { level: 1, name: 'Project not found' })).toBeVisible();
  expect(screen.queryByText('Portfolio Website')).not.toBeInTheDocument();

  await user.click(screen.getByRole('link', { name: 'Back to projects' }));
  expect(screen.getByRole('heading', { level: 1, name: 'Projects list' })).toBeVisible();
});

it('shows optional link, role, and retrospectives only when provided', () => {
  const extra: Project[] = [
    {
      slug: 'full-project',
      title: 'Full Project',
      description: 'Summary',
      techStack: ['Go'],
      image: { src: 'full-project.jpg', alt: 'Full Project logo' },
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
      image: { src: 'personal-project.jpg', alt: 'Personal Project logo' },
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

  expect(projects.map(({ slug }) => slug)).toEqual(['portfolio-website', 'access-aps']);
});
