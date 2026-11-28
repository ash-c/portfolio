import { Box, Container, Heading, Link as ChakraLink, Stack, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';
import { Link as RouterLink, useParams } from 'react-router-dom';
import mtTaranaki from '../assets/mt-taranaki.jpg';
import { findProjectWithDetails } from '../data/projects';

const linkStyles = {
  color: 'primary.600',
  fontWeight: 'medium',
  _hover: { color: 'primary.700' },
  _focusVisible: { outline: '3px solid', outlineColor: 'primary.500', outlineOffset: '2px' },
} as const;

const BackToProjectsLink = () => (
  <ChakraLink asChild {...linkStyles}>
    <RouterLink to="/projects">
      <span aria-hidden="true">←</span> Back to projects
    </RouterLink>
  </ChakraLink>
);

type ExternalLinkProps = {
  href: string;
  children: string;
};

const ExternalLink = ({ href, children }: ExternalLinkProps) => (
  <ChakraLink href={href} target="_blank" rel="noopener noreferrer" {...linkStyles}>
    {children}
  </ChakraLink>
);

type DetailSectionProps = {
  title: string;
  paragraphs: string[];
  children?: ReactNode;
};

const DetailSection = ({ title, paragraphs, children }: DetailSectionProps) => (
  <Stack as="section" align="flex-start" gap={3}>
    <Heading as="h2" size="lg">
      {title}
    </Heading>
    {paragraphs.map((paragraph) => (
      <Text key={paragraph}>{paragraph}</Text>
    ))}
    {children}
  </Stack>
);

const fadeOutMask = 'linear-gradient(to bottom, black 50%, transparent 100%)';

export const ProjectDetailPage = () => {
  const { slug } = useParams();
  const project = findProjectWithDetails(slug);

  if (!project?.details) {
    return (
      <Container maxW="6xl" px={4} py={8}>
        <Stack align="flex-start" gap={4}>
          <Heading as="h1" size="lg">
            Project not found
          </Heading>
          <Text color="gray.600">
            There is no detail page for this project. Browse the full list to find what you are
            looking for.
          </Text>
          <BackToProjectsLink />
        </Stack>
      </Container>
    );
  }

  const { title, link, details } = project;

  return (
    <>
      <Box position="relative" minH={{ base: '24rem', md: '50vh' }} display="flex">
        <Box
          aria-hidden="true"
          position="absolute"
          inset={0}
          backgroundImage={`url(${details.heroImage ?? mtTaranaki})`}
          backgroundSize="cover"
          backgroundPosition="center"
          opacity={0.5}
          css={{ maskImage: fadeOutMask, WebkitMaskImage: fadeOutMask }}
        />
        <Container position="relative" maxW="3xl" px={4} py={8} display="flex">
          <Stack align="flex-start" justify="space-between" gap={8} flex={1}>
            <BackToProjectsLink />
            <Stack align="flex-start" gap={4}>
              <Heading as="h1" size="4xl">
                {title}
              </Heading>
              {link && <ExternalLink href={link}>{`Visit ${title}`}</ExternalLink>}
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container maxW="3xl" px={4} py={8}>
        <Stack gap={8}>
          <DetailSection title="Description" paragraphs={details.description}>
            {details.demo && (
              <ExternalLink href={details.demo.href}>{details.demo.label}</ExternalLink>
            )}
          </DetailSection>
          <DetailSection title="Tech stack" paragraphs={details.techStack} />
          {details.role && <DetailSection title="My role" paragraphs={details.role} />}
          {details.retrospectives?.length ? (
            <DetailSection title="Retrospectives" paragraphs={details.retrospectives} />
          ) : null}
        </Stack>
      </Container>
    </>
  );
};
