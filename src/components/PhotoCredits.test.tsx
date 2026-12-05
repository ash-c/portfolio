import { screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { mtTaranakiCredit, teRewaRewaBridgeCredit, type PhotoCredit } from '../data/photoCredits';
import { renderWithProviders } from '../testing/render';
import { Footer } from './Footer';
import { PhotoCreditsProvider, usePhotoCredit } from './PhotoCredits';

const Photo = ({ credit }: { credit: PhotoCredit }) => {
  usePhotoCredit(credit);
  return null;
};

const Page = ({ credits }: { credits: PhotoCredit[] }) => (
  <PhotoCreditsProvider>
    {credits.map((credit, index) => (
      <Photo key={index} credit={credit} />
    ))}
    <Footer />
  </PhotoCreditsProvider>
);

const footer = () => within(screen.getByRole('contentinfo'));

it('credits each photo on the page once, with links that open in a new tab', () => {
  renderWithProviders(
    <Page credits={[teRewaRewaBridgeCredit, mtTaranakiCredit, mtTaranakiCredit]} />,
  );

  expect(footer().getAllByText(/photo/)).toHaveLength(2);
  expect(
    footer().getByText(
      (_, element) =>
        element?.textContent === 'Te Rewa Rewa Bridge photo public domain (CC0), via Hippopx',
    ),
  ).toBeVisible();
  expect(
    footer().getByText(
      (_, element) => element?.textContent === 'Mt Taranaki photo by Sophie Turner on Unsplash',
    ),
  ).toBeVisible();

  for (const name of ['Hippopx', 'Sophie Turner', 'Unsplash']) {
    const link = footer().getByRole('link', { name });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
  expect(footer().getByRole('link', { name: 'Unsplash' })).toHaveAttribute(
    'href',
    mtTaranakiCredit.source.href,
  );
});

it('removes a credit when its photo leaves the page', () => {
  const { rerender } = renderWithProviders(
    <Page credits={[mtTaranakiCredit, teRewaRewaBridgeCredit]} />,
  );
  expect(footer().getByRole('link', { name: 'Sophie Turner' })).toBeVisible();

  rerender(<Page credits={[teRewaRewaBridgeCredit]} />);

  expect(footer().queryByRole('link', { name: 'Sophie Turner' })).not.toBeInTheDocument();
  expect(footer().getByRole('link', { name: 'Hippopx' })).toBeVisible();
});

it('shows no credits when the page has no credited photos', () => {
  renderWithProviders(<Page credits={[]} />);

  expect(footer().queryByText(/photo/)).not.toBeInTheDocument();
});
