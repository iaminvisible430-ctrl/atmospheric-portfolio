// Centralized Portfolio Configuration — Edit your details here
export const PORTFOLIO_DATA = {
  profile: {
    name: 'Your Name',
    initials: 'YN',
    role: 'Product Engineer & UI Designer',
    availability: 'Available for Select Projects',
    subtitle:
      'I craft fast, accessible web applications, resilient design systems, and thoughtful developer tools with obsessive attention to visual detail.',
    email: 'hello@yourdomain.com',
    location: 'Remote · Worldwide',
    metrics: [
      { value: '5+ yrs', label: 'Experience' },
      { value: '24+', label: 'Shipped Apps' },
      { value: '99.9%', label: 'Core Web Vitals' }
    ],
    socials: [
      { label: 'GitHub', url: 'https://github.com/' },
      { label: 'LinkedIn', url: 'https://linkedin.com/' },
      { label: 'X / Twitter', url: 'https://x.com/' }
    ]
  },
  capabilities: [
    {
      title: 'Full-Stack Web Engineering',
      span: 'wide',
      description:
        'Architecting responsive frontends and scalable APIs with strict type safety, clean state management, and sub-second page loads.',
      tags: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'REST & GraphQL']
    },
    {
      title: 'Design Systems & UI Craft',
      span: 'narrow',
      description:
        'Token-driven component libraries, WCAG AA+ contrast, fluid typography, and purposeful micro-interactions.',
      tags: ['Figma', 'CSS Tokens', 'Accessibility', 'Motion']
    },
    {
      title: 'AI & Automation Workflows',
      span: 'narrow',
      description:
        'Integrating LLM agents, structured tool pipelines, and real-time streaming interfaces into production web apps.',
      tags: ['LLM Agents', 'Tool Use', 'Streaming UI', 'Edge Functions']
    },
    {
      title: 'Performance & Developer Experience',
      span: 'wide',
      description:
        'Automated CI/CD pipelines, bundle optimization, zero-downtime deployments, and maintainable documentation.',
      tags: ['Vite', 'GitHub Actions', 'Vercel', 'Docker', 'Playwright']
    }
  ],
  projects: [
    {
      id: 'design-system',
      title: 'Prism Token & Component Kit',
      category: 'Design Systems',
      year: '2026',
      impact: '42% faster UI delivery',
      gradient: 'linear-gradient(135deg, rgba(16,185,129,0.22), rgba(99,102,241,0.18))',
      summary:
        'A multi-theme design system featuring semantic color tokens, accessible primitives, and automated Figma-to-CSS sync.',
      stack: ['CSS Variables', 'TypeScript', 'Storybook', 'ARIA'],
      highlights: [
        'Unified 38+ accessible UI primitives with keyboard navigation and focus management.',
        'Automated dark/light theme token generation with zero runtime CSS overhead.',
        'Reduced front-end styling regressions across product squads.'
      ],
      repoUrl: 'https://github.com/',
      liveUrl: '#work'
    },
    {
      id: 'ai-workspace',
      title: 'Pulse AI Workflow Studio',
      category: 'AI & Tools',
      year: '2026',
      impact: '10k+ daily runs',
      gradient: 'linear-gradient(135deg, rgba(99,102,241,0.24), rgba(236,72,153,0.16))',
      summary:
        'An interactive node-based prompt and tool orchestration canvas with live streaming telemetry and cost tracking.',
      stack: ['React', 'WebSockets', 'Edge API', 'Canvas'],
      highlights: [
        'Real-time streaming execution logs with token and latency breakdown.',
        'Modular node architecture supporting custom API webhooks and JSON schemas.',
        'Keyboard-first command palette for rapid workflow editing.'
      ],
      repoUrl: 'https://github.com/',
      liveUrl: '#work'
    },
    {
      id: 'analytics-hub',
      title: 'MetricFlow Telemetry Dashboard',
      category: 'Web Apps',
      year: '2025',
      impact: '60fps data views',
      gradient: 'linear-gradient(135deg, rgba(14,165,233,0.22), rgba(16,185,129,0.16))',
      summary:
        'High-density SaaS analytics platform engineered for real-time product funnels, cohort retention, and instant CSV exports.',
      stack: ['Vite', 'TypeScript', 'SVG Charts', 'PostgreSQL'],
      highlights: [
        'Rendered 50,000+ time-series points smoothly using virtualized SVG layers.',
        'Built shareable filtered report URLs and role-based workspace views.',
        'Achieved 99 Lighthouse Performance score on production builds.'
      ],
      repoUrl: 'https://github.com/',
      liveUrl: '#work'
    }
  ],
  experience: [
    {
      period: '2024 — Present',
      role: 'Senior Product Engineer',
      organization: 'Your Current Company / Studio',
      description:
        'Leading front-end architecture, design system governance, and AI-assisted product experiences from concept to production.'
    },
    {
      period: '2022 — 2024',
      role: 'Full-Stack Developer',
      organization: 'Previous Product Team',
      description:
        'Shipped customer-facing web applications, API integrations, and performance optimizations across core SaaS workflows.'
    },
    {
      period: '2020 — 2022',
      role: 'UI Engineer & Designer',
      organization: 'Independent / Freelance',
      description:
        'Partnered with early-stage founders to design and launch high-converting landing pages, MVPs, and brand systems.'
    }
  ]
};
