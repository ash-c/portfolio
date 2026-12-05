import { screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { mtTaranakiCredit } from '../data/photoCredits';
import { renderWithProviders } from '../testing/render';
import { Footer } from './Footer';
import { HeroSection } from './HeroSection';
import { PhotoCreditsProvider } from './PhotoCredits';

it.each(['overlay', 'faded'] as const)(
  'shows its content and credits its photo in the footer (%s)',
  (variant) => {
    renderWithProviders(
      <PhotoCreditsProvider>
        <HeroSection image="hero.jpg" credit={mtTaranakiCredit} variant={variant}>
          <h1>Hero title</h1>
        </HeroSection>
        <Footer />
      </PhotoCreditsProvider>,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Hero title' })).toBeVisible();
    expect(
      within(screen.getByRole('contentinfo')).getByRole('link', { name: 'Sophie Turner' }),
    ).toBeVisible();
  },
);

it('adds no footer credit for an uncredited photo', () => {
  renderWithProviders(
    <PhotoCreditsProvider>
      <HeroSection image="screenshot.jpg">
        <h1>Hero title</h1>
      </HeroSection>
      <Footer />
    </PhotoCreditsProvider>,
  );

  expect(
    within(screen.getByRole('contentinfo')).queryByRole('link', { name: 'Sophie Turner' }),
  ).not.toBeInTheDocument();
});
