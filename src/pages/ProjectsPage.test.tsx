import { screen, within } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { expect, it } from 'vitest';
import { projects, type Project } from '../data/projects';
import { renderWithProviders } from '../testing/render';
import { ProjectsPage } from './ProjectsPage';

const cardFor = (title: string) =>
  screen.getByRole('heading', { level: 2, name: title }).parentElement!;

const expectSecureExternalLink = (link: HTMLElement, href: string) => {
  expect(link).toHaveAttribute('href', href);
  expect(link).toHaveAttribute('target', '_blank');
  expect(link.getAttribute('rel')?.split(/\s+/)).toEqual(
    expect.arrayContaining(['noopener', 'noreferrer']),
  );
};

const withExtraProjects = async (extra: Project[], run: () => Promise<void> | void) => {
  const originalLength = projects.length;
  projects.push(...extra);
  try {
    await run();
  } finally {
    projects.splice(originalLength);
  }
};

it('shows the real projects in order with their summaries and technologies', () => {
  renderWithProviders(<ProjectsPage />);

  expect(screen.getByRole('heading', { level: 1, name: 'Projects' })).toBeVisible();
  expect(
    screen.getByText('A selection of my personal projects and professional work.'),
  ).toBeVisible();
  expect(
    screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent),
  ).toEqual(['Portfolio Website', 'Access APS']);

  for (const { title, description, techStack, image } of projects) {
    const card = within(cardFor(title));
    expect(card.getByRole('img', { name: image.alt })).toBeVisible();
    expect(card.getByText(description)).toBeVisible();
    for (const technology of techStack) {
      expect(card.getByText(technology)).toBeVisible();
    }
  }

  expect(screen.getByText(/The Access Group NZ/)).toBeVisible();
  expect(screen.queryByText(/Project (One|Two|Three)/)).not.toBeInTheDocument();
  expect(screen.queryByText(/Replace these placeholders/)).not.toBeInTheDocument();
});

it('gives each real card a single title link to its detail page', () => {
  renderWithProviders(<ProjectsPage />);

  const links = screen.getAllByRole('link');
  expect(links.map((link) => link.textContent)).toEqual(['Portfolio Website', 'Access APS']);

  for (const [title, href] of [
    ['Portfolio Website', '/projects/portfolio-website'],
    ['Access APS', '/projects/access-aps'],
  ]) {
    const link = screen.getByRole('link', { name: title });
    expect(link).toHaveTextContent(new RegExp(`^${title}$`));
    expect(link).toHaveAttribute('href', href);
    expect(link).not.toHaveAttribute('target');

    expect(screen.getByRole('heading', { level: 2, name: title })).toContainElement(link);
    const card = within(cardFor(title));
    expect(card.getByText('Read more')).toBeVisible();
    expect(card.getAllByRole('link')).toEqual([link]);
    expect(card.queryByRole('button')).not.toBeInTheDocument();
    expect(card.queryByText('View Project')).not.toBeInTheDocument();
  }

  expect(within(cardFor('Portfolio Website')).getByText('Chakra UI')).toBeVisible();
  const aps = within(cardFor('Access APS'));
  expect(aps.getByText(/I build APS NZ Tax/)).toBeVisible();
  expect(aps.getByText('Kafka')).toBeVisible();
  expect(screen.queryByText(/youtube/i)).not.toBeInTheDocument();
});

it('opens the detail route when a focused card is activated with Enter', async () => {
  const { user } = renderWithProviders(
    <Routes>
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/projects/:slug" element={<h1>Detail route</h1>} />
    </Routes>,
    { initialEntries: ['/projects'] },
  );

  await user.tab();
  expect(screen.getByRole('link', { name: 'Portfolio Website' })).toHaveFocus();
  await user.tab();
  expect(screen.getByRole('link', { name: 'Access APS' })).toHaveFocus();
  await user.keyboard('{Enter}');

  expect(screen.getByRole('heading', { level: 1, name: 'Detail route' })).toBeVisible();
});

it('renders any number of additional projects, preferring detail pages over external links', async () => {
  const extra: Project[] = [
    {
      slug: 'external-tool',
      title: 'External Tool',
      description: 'A much longer description '.repeat(12).trim(),
      techStack: ['Go', 'gRPC', 'Kubernetes', 'PostgreSQL', 'Terraform', 'Docker', 'Redis'],
      image: { src: 'external-tool.jpg', alt: 'External Tool logo' },
      link: 'https://example.com/tool',
    },
    {
      slug: 'detailed-library',
      title: 'Detailed Library',
      description: 'A library with both a detail page and a public site.',
      techStack: ['TypeScript'],
      image: { src: 'detailed-library.jpg', alt: 'Detailed Library logo' },
      link: 'https://example.com/library',
      details: { description: ['Intro'], techStack: [] },
    },
    {
      slug: 'odd-one-out',
      title: 'Odd One Out',
      description: 'A summary-only card in an incomplete final row.',
      techStack: ['Rust'],
      image: { src: 'odd-one-out.jpg', alt: 'Odd One Out logo' },
    },
  ];

  await withExtraProjects(extra, () => {
    renderWithProviders(<ProjectsPage />);

    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(5);

    const external = screen.getByRole('link', { name: 'External Tool' });
    expectSecureExternalLink(external, 'https://example.com/tool');
    expect(within(cardFor('External Tool')).getByText('View Project')).toBeVisible();
    expect(within(cardFor('External Tool')).getByText('Redis')).toBeVisible();
    expect(within(cardFor('External Tool')).getAllByRole('link')).toEqual([external]);

    const detailed = screen.getByRole('link', { name: 'Detailed Library' });
    expect(detailed).toHaveAttribute('href', '/projects/detailed-library');
    expect(within(cardFor('Detailed Library')).getByText('Read more')).toBeVisible();

    expect(within(cardFor('Odd One Out')).queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(4);
  });

  expect(projects.map(({ slug }) => slug)).toEqual(['portfolio-website', 'access-aps']);
});
