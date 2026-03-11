// Update this file when replacing placeholders with real portfolio content.
// Personal info, profile image, social links, GitHub link, email, projects,
// certificates, and skills are all centralized here.

export type SocialLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  description: string;
  heroDescription: string;
  metaPrimary: string;
  metaSecondary: string;
  heroBackground: string;
  technologies: string[];
  image: string;
  liveLink: string;
  repositoryLink: string;
};

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  link?: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  skills: string[];
};

export type AboutInfoGroup = {
  label: string;
  items: string[];
};

export type AboutMilestone = {
  topLabel: string;
  value: string;
  bottomLabel: string;
};

export const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
] as const;

export const siteContent = {
  brand: "Lorem.",
  hero: {
    compactBrand: "L / P",
    locationLine: "LOREM, 08:34 PM UTC",
    eyebrow: "Lorem ipsum portfolio",
    headline: "lorem ipsum",
    metaPrimary: "AGENCY. LOREM",
    metaSecondary: "YEAR. 2026",
    intro:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. A journey discovering placeholder ideas.",
    supportingText:
      "LOREM, I AM IPSUM. A PLACEHOLDER CREATIVE DEVELOPER AND LOREM CO-FOUNDER.",
    portfolioLabel: "portfolio 2026",
    scrollLabel: "scroll",
    counterLabelTop: "project",
    counterLabelBottom: "number",
    counterCurrent: "01",
    counterTotal: "03",
    ctaLabel: "Visit",
    email: "hello@example.com",
    profileImage: "/placeholders/profile-monochrome.svg",
    profileImageAlt: "Placeholder monochrome profile portrait",
  },
  about: {
    panelTitle: "About\nLorem",
    intro:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor. Lorem ipsum placeholder creative profile and co-founder statement.",
    awardsTitle: "Lorem &\nIpsum",
    clientsTitle: "Dolor &\nSit",
    portraitImage: "/placeholders/about-portrait.svg",
    portraitAlt: "Placeholder portrait for the about section",
    rightsText: "All rights reserved\nPlaceholder lorem 2026",
  },
  projects: {
    eyebrow: "Amet cursus sit",
    title: "Vitae suscipit tellus mauris a diam maecenas.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  skills: {
    eyebrow: "Habitasse platea",
    title: "Tellus pellentesque eu tincidunt tortor aliquam nulla.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Facilisi morbi tempus iaculis urna id volutpat lacus laoreet non curabitur.",
  },
  certificates: {
    eyebrow: "Pulvinar sapien",
    title: "Felis eget nunc lobortis mattis aliquam faucibus.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  contact: {
    eyebrow: "Nibh praesent",
    title: "Ultrices neque ornare aenean euismod elementum nisi.",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Eu tincidunt tortor aliquam nulla facilisi cras fermentum odio eu.",
    ctaLabel: "Lorem via email",
  },
  footer:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Placeholder portfolio scaffold.",
} as const;

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://example.com/instagram" },
  { label: "Facebook", href: "https://example.com/facebook" },
  { label: "WhatsApp", href: "https://example.com/whatsapp" },
  { label: "LinkedIn", href: "https://example.com/linkedin" },
  { label: "GitHub", href: "https://example.com/github" },
];

export const aboutActionLinks: SocialLink[] = [
  { label: "Email", href: "mailto:hello@example.com" },
  { label: "LinkedIn", href: "https://example.com/linkedin" },
  { label: "Twitter / X", href: "https://example.com/twitter" },
  { label: "Instagram", href: "https://example.com/instagram" },
];

export const aboutAwards: AboutInfoGroup[] = [
  {
    label: "Lorem",
    items: [
      "ipsum award (1)",
      "dolor mention (3)",
      "sit amet recognition (2)",
      "lorem selection (1)",
    ],
  },
  {
    label: "Ipsum",
    items: ["dolor feature (2)", "amet note (1)"],
  },
  {
    label: "Sit",
    items: ["lorem spotlight (4)", "ipsum highlight (1)"],
  },
];

export const aboutClients: AboutInfoGroup[] = [
  {
    label: "Lorem",
    items: [
      "ipsum / dolor / sit / amet / elit / nunc",
      "urna / vitae / massa / etiam / velit",
    ],
  },
  {
    label: "Ipsum",
    items: ["lorem / dolor / amet / integer / nibh", "purus / tempus / eros"],
  },
];

export const aboutMilestones: AboutMilestone[] = [
  { topLabel: "Lorem", value: "2011", bottomLabel: "Ipsum" },
  { topLabel: "Dolor", value: "2016", bottomLabel: "Sit" },
  { topLabel: "Amet", value: "2025", bottomLabel: "Elit" },
];

export const projects: Project[] = [
  {
    title: "Lorem ipsum dolor sit amet",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    heroDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. A curated placeholder project exploring calm motion and monochrome composition.",
    metaPrimary: "STUDIO. LOREM",
    metaSecondary: "YEAR. 2026",
    heroBackground: "#cdd2da",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    image: "/placeholders/project-editorial.svg",
    liveLink: "https://example.com/project-alpha-live",
    repositoryLink: "https://example.com/project-alpha-repository",
  },
  {
    title: "Vestibulum lorem sed risus",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra ipsum nunc aliquet bibendum enim facilisis gravida neque convallis.",
    heroDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. A placeholder digital experience shaped around editorial rhythm and visual restraint.",
    metaPrimary: "AGENCY. IPSUM",
    metaSecondary: "YEAR. 2025",
    heroBackground: "#d8d1c8",
    technologies: ["React", "Vite", "Express.js", "CSS"],
    image: "/placeholders/project-atelier.svg",
    liveLink: "https://example.com/project-beta-live",
    repositoryLink: "https://example.com/project-beta-repository",
  },
  {
    title: "Tempus imperdiet nulla malesuada",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non enim praesent elementum facilisis leo vel fringilla est ullamcorper.",
    heroDescription:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. A placeholder interface system focused on modular grids and refined interaction.",
    metaPrimary: "LAB. DOLOR",
    metaSecondary: "YEAR. 2024",
    heroBackground: "#cbd4cf",
    technologies: ["NestJS", "TypeScript", "UI", "UX"],
    image: "/placeholders/project-grid.svg",
    liveLink: "https://example.com/project-gamma-live",
    repositoryLink: "https://example.com/project-gamma-repository",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Lorem integer",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.",
    skills: [
      "JavaScript",
      "TypeScript",
      "Next.js",
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "NestJS",
    ],
  },
  {
    title: "Dolor convallis",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam purus sit.",
    skills: ["CSS", "Tailwind CSS", "UI", "UX", "Basic DevOps"],
  },
  {
    title: "Nunc scelerisque",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed vulputate mi sit.",
    skills: ["Intermediate English", "Good communicator"],
  },
];

export const certificates: Certificate[] = [
  {
    title: "Lorem ipsum fundamentals",
    issuer: "Placeholder Academy",
    date: "01 / 2026",
    link: "https://example.com/certificate-alpha",
  },
  {
    title: "Dolor sit amet intensive",
    issuer: "Placeholder Institute",
    date: "08 / 2025",
    link: "https://example.com/certificate-beta",
  },
  {
    title: "Consectetur adipiscing workshop",
    issuer: "Placeholder Center",
    date: "03 / 2025",
  },
];
