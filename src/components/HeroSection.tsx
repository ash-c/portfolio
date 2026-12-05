import { ReactNode } from 'react';
import { Box, Container, VStack } from '@chakra-ui/react';
import type { PhotoCredit } from '../data/photoCredits';
import { usePhotoCredit } from './PhotoCredits';

type HeroSectionProps = {
  image: string;
  credit?: PhotoCredit;
  // `overlay` centres white text over a darkened full-strength photo; `faded` places
  // left-aligned content over a translucent photo that fades into the page.
  variant?: 'overlay' | 'faded';
  children: ReactNode;
};

const fadeOutMask = 'linear-gradient(to bottom, black 50%, transparent 100%)';

export const HeroSection = ({ image, credit, variant = 'overlay', children }: HeroSectionProps) => {
  usePhotoCredit(credit);

  if (variant === 'faded') {
    return (
      <Box as="section" position="relative" minH={{ base: '24rem', md: '50vh' }} display="flex">
        <Box
          aria-hidden="true"
          position="absolute"
          inset={0}
          backgroundImage={`url(${image})`}
          backgroundSize="cover"
          backgroundPosition="center"
          opacity={0.5}
          css={{ maskImage: fadeOutMask, WebkitMaskImage: fadeOutMask }}
        />
        <Container position="relative" maxW="3xl" px={4} py={8} display="flex">
          {children}
        </Container>
      </Box>
    );
  }

  return (
    <Box
      as="section"
      position="relative"
      minH="70vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      backgroundImage={`url(${image})`}
      backgroundSize="cover"
      backgroundPosition="center"
    >
      <Box position="absolute" inset={0} bg="blackAlpha.600" />
      <VStack position="relative" gap={4} px={4} py={16} textAlign="center" maxW="3xl">
        {children}
      </VStack>
    </Box>
  );
};
