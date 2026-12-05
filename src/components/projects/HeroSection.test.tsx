import { screen } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { expect, it } from 'vitest';
import { renderWithProviders } from '../../testing/render';
import { HeroSection } from './HeroSection';

it('introduces the projects page', () => {
  renderWithProviders(
    <Routes>
      <Route path="/" element={<HeroSection />} />
    </Routes>,
  );

  expect(screen.getByRole('heading', { level: 1, name: 'Projects' })).toBeVisible();
  expect(
    screen.getByText('A selection of my personal projects and professional work.'),
  ).toBeVisible();
});
