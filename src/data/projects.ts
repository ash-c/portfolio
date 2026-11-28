export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectDetails = {
  description: string[];
  techStack: string[];
  role?: string[];
  retrospectives?: string[];
  demo?: ProjectLink;
  heroImage?: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  details?: ProjectDetails;
};

export const projects: Project[] = [
  {
    slug: 'portfolio-website',
    title: 'Portfolio Website',
    description: 'I designed and built this portfolio to share my work, experience, and interests.',
    techStack: ['React', 'TypeScript', 'Chakra UI'],
  },
  {
    slug: 'access-aps-nz',
    title: 'Access APS NZ',
    description:
      'Through my work at The Access Group NZ, I primarily work on APS NZ Tax, helping accountants prepare and file tax returns directly with IRD.',
    techStack: ['TypeScript', 'React', 'Serverless', 'AWS', 'Kafka'],
    details: {
      description: [
        'APS NZ Tax is the main focus of my professional work at The Access Group NZ. It helps accountants prepare tax returns and file them directly with IRD.',
      ],
      techStack: [
        'APS is built with TypeScript and React, running on serverless AWS, with Kafka connecting its systems.',
        'APS combines an established desktop application with a modern cloud website. Kafka synchronises data between the two in both directions, and the desktop software also calls cloud APIs directly.',
      ],
      role: [
        'I led the technical planning for moving tax return preparation to the cloud and built its first iteration, moving preparation away from desktop software that is approximately 30 years old.',
        'This work is one part of the wider APS product, which is built and maintained by a team.',
        'I am expanding into other areas of the APS cloud platform. I also work on security remediation and infrastructure-as-code hardening, and I monitor security findings for the projects I own.',
        'I use AI-assisted development with Devin as part of how I build software.',
      ],
      demo: {
        label: 'Watch the APS NZ software demo on YouTube',
        href: 'https://www.youtube.com/watch?v=yV0DkaFV2pM',
      },
    },
  },
];

export const getProjectDetailPath = ({ slug, details }: Project) =>
  details ? `/projects/${slug}` : undefined;

export const findProjectWithDetails = (slug: string | undefined) =>
  projects.find((project) => project.slug === slug && project.details);
