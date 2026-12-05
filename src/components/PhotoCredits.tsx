import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { Link as ChakraLink, Stack, Text } from '@chakra-ui/react';
import type { CreditLink, PhotoCredit } from '../data/photoCredits';

type RegisterCredit = (credit: PhotoCredit) => () => void;

const CreditsContext = createContext<PhotoCredit[]>([]);
const RegisterCreditContext = createContext<RegisterCredit | undefined>(undefined);

export const PhotoCreditsProvider = ({ children }: { children: ReactNode }) => {
  const [credits, setCredits] = useState<PhotoCredit[]>([]);

  const register = useCallback<RegisterCredit>((credit) => {
    setCredits((current) => [...current, credit]);
    return () =>
      setCredits((current) => {
        const index = current.indexOf(credit);
        return [...current.slice(0, index), ...current.slice(index + 1)];
      });
  }, []);

  return (
    <RegisterCreditContext.Provider value={register}>
      <CreditsContext.Provider value={credits}>{children}</CreditsContext.Provider>
    </RegisterCreditContext.Provider>
  );
};

// Lists a photo's credit in the footer for as long as the calling component is mounted.
export const usePhotoCredit = (credit?: PhotoCredit) => {
  const register = useContext(RegisterCreditContext);
  useEffect(() => (register && credit ? register(credit) : undefined), [register, credit]);
};

const CreditAnchor = ({ link }: { link: CreditLink }) => (
  <ChakraLink
    href={link.href}
    target="_blank"
    rel="noopener noreferrer"
    color="gray.600"
    textDecoration="underline"
    _hover={{ color: 'gray.800' }}
  >
    {link.name}
  </ChakraLink>
);

export const PhotoCreditList = () => {
  const credits = [...new Set(useContext(CreditsContext))];
  if (credits.length === 0) {
    return null;
  }

  return (
    <Stack gap={1}>
      {credits.map(({ subject, author, licence, source }) => (
        <Text key={subject} fontSize="xs" color="gray.600">
          {subject} photo{' '}
          {author ? (
            <>
              by <CreditAnchor link={author} /> on
            </>
          ) : (
            <>{licence}, via</>
          )}{' '}
          <CreditAnchor link={source} />
        </Text>
      ))}
    </Stack>
  );
};
