import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { App } from './App';

beforeEach(() => window.history.replaceState(null, '', '/'));
afterEach(() => window.history.replaceState(null, '', '/'));

it('opens the home page and follows its project link', async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(await screen.findByRole('heading', { level: 1, name: 'Ash Crockett' })).toBeVisible();
  expect(window.location.pathname).toBe('/');

  await user.click(screen.getByRole('link', { name: 'View my work' }));

  expect(await screen.findByRole('heading', { level: 1, name: 'Projects' })).toBeVisible();
  expect(window.location.pathname).toBe('/projects');
});

it('opens the projects page directly at /projects', async () => {
  window.history.replaceState(null, '', '/projects');
  render(<App />);

  expect(await screen.findByRole('heading', { level: 1, name: 'Projects' })).toBeVisible();
  expect(screen.getByRole('heading', { level: 2, name: 'Access APS' })).toBeVisible();
});

it('opens the APS detail page directly at /projects/access-aps', async () => {
  window.history.replaceState(null, '', '/projects/access-aps');
  render(<App />);

  expect(await screen.findByRole('heading', { level: 1, name: 'Access APS' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Watch the APS NZ Tax demo on YouTube' })).toBeVisible();
});

it('opens the portfolio detail page directly at /projects/portfolio-website', async () => {
  window.history.replaceState(null, '', '/projects/portfolio-website');
  render(<App />);

  expect(await screen.findByRole('heading', { level: 1, name: 'Portfolio Website' })).toBeVisible();
  expect(screen.getByText(/Playwright for browser tests/)).toBeVisible();
});

it('navigates from the APS card to its detail page and back to projects', async () => {
  const user = userEvent.setup();
  window.history.replaceState(null, '', '/projects');
  render(<App />);

  await user.click(await screen.findByRole('link', { name: 'Access APS' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Access APS' })).toBeVisible();
  expect(window.location.pathname).toBe('/projects/access-aps');

  await user.click(screen.getByRole('link', { name: 'Back to projects' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Projects' })).toBeVisible();
  expect(window.location.pathname).toBe('/projects');
});

it('navigates from Home to Projects and back via the header', async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(await screen.findByRole('heading', { level: 1, name: 'Ash Crockett' })).toBeVisible();
  const header = within(screen.getByRole('banner'));

  await user.click(header.getByRole('link', { name: 'Projects' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Projects' })).toBeVisible();
  expect(window.location.pathname).toBe('/projects');

  await user.click(header.getByRole('link', { name: 'Home' }));
  expect(await screen.findByRole('heading', { level: 1, name: 'Ash Crockett' })).toBeVisible();
  expect(window.location.pathname).toBe('/');
});

it.each([
  { path: '/', heading: 'Ash Crockett', credited: ['Sophie Turner'], uncredited: ['Hippopx'] },
  {
    path: '/projects',
    heading: 'Projects',
    credited: ['Sophie Turner', 'Hippopx'],
    uncredited: [],
  },
  {
    path: '/projects/portfolio-website',
    heading: 'Portfolio Website',
    credited: ['Sophie Turner'],
    uncredited: ['Hippopx'],
  },
  {
    path: '/projects/access-aps',
    heading: 'Access APS',
    credited: [],
    uncredited: ['Sophie Turner', 'Hippopx'],
  },
])('credits only the photos shown on $path', async ({ path, heading, credited, uncredited }) => {
  window.history.replaceState(null, '', path);
  render(<App />);

  expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeVisible();
  const footer = within(screen.getByRole('contentinfo'));
  for (const name of credited) {
    expect(footer.getByRole('link', { name })).toBeVisible();
  }
  for (const name of uncredited) {
    expect(footer.queryByRole('link', { name })).not.toBeInTheDocument();
  }
});
