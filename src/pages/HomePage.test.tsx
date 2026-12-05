import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { expect, it } from 'vitest';
import { renderWithProviders } from '../testing/render';
import { HomePage } from './HomePage';

it('combines the introduction, about, skills, and contact sections on the home page', () => {
  renderWithProviders(<HomePage />);

  expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName('Ash Crockett');
  for (const name of ['About me', 'Skills & expertise', 'Get in touch']) {
    expect(screen.getByRole('heading', { level: 2, name })).toBeVisible();
  }
  expect(screen.getByRole('link', { name: 'View my work' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Connect on LinkedIn' })).toBeVisible();
});

it('introduces Ash in the hero and lets keyboard users open the projects page', async () => {
  const { user } = renderWithProviders(
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects" element={<h1>Projects content</h1>} />
    </Routes>,
  );

  expect(screen.getByText('Full-stack software engineer')).toBeVisible();
  expect(screen.getByText(/Based in Taranaki, NZ/)).toBeVisible();

  const projects = screen.getByRole('link', { name: 'View my work' });
  expect(projects).toHaveAttribute('href', '/projects');

  await user.tab();
  expect(projects).toHaveFocus();
  await user.keyboard('{Enter}');

  expect(await screen.findByRole('heading', { name: 'Projects content' })).toBeVisible();
});
