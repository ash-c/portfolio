import accessApsIcon from '../assets/access-aps-icon.png';
import apsNzTaxClientReturns from '../assets/aps-nz-tax-client-returns.jpg';
import mtTaranaki from '../assets/mt-taranaki.jpg';
import { mtTaranakiCredit, type PhotoCredit } from './photoCredits';

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  credit?: PhotoCredit;
};

export type ProjectDetails = {
  description: string[];
  techStack: string[];
  role?: string[];
  retrospectives?: string[];
  descriptionLink?: ProjectLink;
  roleLink?: ProjectLink;
  heroImage?: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  techStack: string[];
  image: ProjectImage;
  link?: string;
  details?: ProjectDetails;
};

export const projects: Project[] = [
  {
    slug: 'portfolio-website',
    title: 'Portfolio Website',
    description: 'I designed and built this portfolio to share my work, experience, and interests.',
    techStack: ['React', 'TypeScript', 'Chakra UI'],
    image: {
      src: mtTaranaki,
      alt: "Mount Taranaki, the portfolio site's hero image",
      credit: mtTaranakiCredit,
    },
    details: {
      description: [
        'I designed and built this portfolio to share my work, experience, and interests. It is a single-page React application styled with Chakra UI and deployed to Netlify.',
        'The site is tested end to end: unit tests cover every page, and browser tests run accessibility scans and visual regression checks on every change.',
      ],
      techStack: [
        'The app is built with React 19 and TypeScript, styled with Chakra UI 3, routed with react-router-dom 7, and bundled with webpack 5.',
        'Testing uses Vitest with Testing Library for unit tests and Playwright for browser tests across Chromium, Firefox, WebKit and an emulated mobile viewport. CI runs lint, typecheck, coverage, the production build, and the browser suite before deploy.',
      ],
    },
  },
  {
    slug: 'access-aps',
    title: 'Access APS',
    description:
      "At The Access Group NZ, I build APS NZ Tax, which lets accountants prepare and file tax returns with IRD and reconcile their clients' tax positions.",
    techStack: ['TypeScript', 'React', 'Serverless', 'AWS', 'DynamoDB', 'MySQL', 'Kafka'],
    image: { src: accessApsIcon, alt: 'Access APS product icon' },
    details: {
      description: [
        'Access APS is a complete practice management, tax and compliance suite for accounting firms in Australia and New Zealand. Workflow, timesheets and billing, CRM, reporting, the XPA ledger and tax software all sit together in one connected platform.',
        'That platform is backed by more than 30 years of compliance software development, and now includes Access Evo, which brings AI features such as Copilot AI and a refreshed user experience.',
      ],
      techStack: [
        'Behind the suite, an established desktop application works alongside a modern cloud platform built with TypeScript and React on Serverless AWS, with DynamoDB and MySQL databases running in AWS.',
        'Kafka connects the two, synchronising data between the cloud and desktop solutions in both directions, while the desktop software also calls cloud APIs directly.',
        'Devin AI, provided to us by The Access Group, is part of how our team develops every day.',
      ],
      role: [
        "For nearly all of my time on Access APS, my primary role has been on APS NZ Tax, which lets accountants prepare tax returns and file them directly with IRD. We also retrieve transactional data from IRD, so accountants can reconcile their clients' tax positions.",
        'Along the way, I led the technical planning for moving tax return preparation to the cloud and built its first iteration, replacing workflows in desktop software that is approximately 30 years old.',
        'More recently, I have been working across other parts of APS, mostly on security fixes and infrastructure-as-code hardening.',
      ],
      heroImage: apsNzTaxClientReturns,
      descriptionLink: {
        label: 'Learn more about Access APS',
        href: 'https://www.theaccessgroup.com/en-au/products/aps/',
      },
      roleLink: {
        label: 'Watch the APS NZ Tax demo on YouTube',
        href: 'https://www.youtube.com/watch?v=yV0DkaFV2pM',
      },
    },
  },
];

export const getProjectDetailPath = ({ slug, details }: Project) =>
  details ? `/projects/${slug}` : undefined;

export const findProjectWithDetails = (slug: string | undefined) =>
  projects.find((project) => project.slug === slug && project.details);
