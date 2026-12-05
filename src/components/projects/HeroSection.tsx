import { Box, Heading, Text, VStack } from '@chakra-ui/react';
import heroImage from '../../assets/te-rewa-rewa-bridge.jpg';

export const HeroSection = () => {
  return (
    <Box
      as="section"
      position="relative"
      minH="70vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      backgroundImage={`url(${heroImage})`}
      backgroundSize="cover"
      backgroundPosition="center"
    >
      <Box position="absolute" inset={0} bg="blackAlpha.600" />
      <VStack position="relative" gap={4} px={4} py={16} textAlign="center" maxW="3xl">
        <Heading as="h1" size={{ base: '4xl', md: '6xl' }} color="white">
          Projects
        </Heading>
        <Text fontSize="lg" color="whiteAlpha.900">
          A selection of my personal projects and professional work.
        </Text>
      </VStack>
    </Box>
  );
};
