import { Box, Button, Heading, Text } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import heroImage from '../assets/mt-taranaki.jpg';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/home/AboutSection';
import { SkillsSection } from '../components/home/SkillsSection';
import { ContactSection } from '../components/home/ContactSection';
import { mtTaranakiCredit } from '../data/photoCredits';

export const HomePage = () => {
  return (
    <Box>
      <HeroSection image={heroImage} credit={mtTaranakiCredit}>
        <Heading as="h1" size={{ base: '4xl', md: '6xl' }} color="white">
          Ash Crockett
        </Heading>
        <Text fontSize={{ base: 'xl', md: '2xl' }} fontWeight="semibold" color="highlight.300">
          Full-stack software engineer
        </Text>
        <Text fontSize="lg" color="whiteAlpha.900">
          Based in Taranaki, NZ — I build software that solves real problems for people.
        </Text>
        <Button
          asChild
          size="lg"
          mt={4}
          bg="highlight.500"
          color="gray.900"
          _hover={{ bg: 'highlight.400' }}
          _active={{ bg: 'highlight.600' }}
        >
          <RouterLink to="/projects">View my work</RouterLink>
        </Button>
      </HeroSection>
      <AboutSection />
      <SkillsSection />
      <ContactSection />
    </Box>
  );
};
