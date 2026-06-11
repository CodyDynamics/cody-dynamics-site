import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Brain,
  Cloud,
  Database,
  Link2,
  Server,
} from "lucide-react";

export const siteConfig = {
  name: "Cody Dynamics",
  copyright: "© 2023 Cody Dynamics. All rights reserved.",
};

export const navLinks = [
  { label: "Product", href: "#product" },
  { label: "Solutions", href: "#solutions" },
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", href: "#resources" },
  { label: "Company", href: "#company" },
  { label: "Testimonials", href: "#testimonials" },
] as const;

export const heroContent = {
  title: "AI-powered Revenue Cycle Automation",
  description:
    "Transform healthcare operations with intelligent automation that reduces denials, accelerates reimbursements, and gives your team time back for patient care.",
  features: [
    "Medical coding",
    "Prior authorization",
    "Advanced Analytics",
    "Dental management",
    "Payment posting",
    "Claims management",
  ],
  stats: [
    { value: "$2.4M", label: "Recovered Revenue" },
    { value: "98.2%", label: "Auth Success Rate" },
  ],
};

export const trustedByContent = {
  title: "Trusted by leading healthcare enterprises",
  logos: ["MedCorp", "HealthSystems", "CarePartners", "Unity Health"],
};

export const fixSystemsContent = {
  title: "Fix Your Systems. Scale Your Business.",
  paragraphs: [
    "We build custom software platforms that align technology with your revenue cycle goals—not the other way around.",
    "From legacy modernization to greenfield builds, our teams deliver backend systems, integrations, and analytics that scale with your organization.",
  ],
  checklist: [
    "Efficient backend systems tailored to healthcare workflows",
    "Operational efficiency through automation and clean data pipelines",
    "Scalable infrastructure designed for enterprise growth",
  ],
};

export type ServiceItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: ServiceItem[] = [
  {
    title: "Backend platform development",
    description:
      "Robust APIs, microservices, and data layers built for reliability and compliance in regulated environments.",
    icon: Server,
  },
  {
    title: "Data & analytics platforms",
    description:
      "Dashboards, reporting pipelines, and decision-ready insights across your revenue cycle.",
    icon: BarChart3,
  },
  {
    title: "AI & automation solutions",
    description:
      "Intelligent workflows for coding, authorization, and claims—reducing manual work and error rates.",
    icon: Brain,
  },
  {
    title: "Systems integration",
    description:
      "Connect EHR, billing, and third-party tools with secure, maintainable integration patterns.",
    icon: Link2,
  },
  {
    title: "Cloud architecture",
    description:
      "Cloud-native designs with security, observability, and cost control baked in from day one.",
    icon: Cloud,
  },
  {
    title: "Technology strategy",
    description:
      "Roadmaps and architecture guidance so every investment supports measurable business outcomes.",
    icon: Database,
  },
];

export const technologyContent = {
  title: "Technology That Supports the Business, Not Just the Stack",
  checklist: [
    "Platforms aligned to revenue cycle KPIs",
    "Reduced technical debt and integration sprawl",
    "Faster time-to-value for new capabilities",
    "Security and compliance by design",
  ],
  gainsTitle: "What You Gain",
  gains: [
    "Higher clean claim rates",
    "Shorter days in A/R",
    "Fewer prior-auth denials",
    "Better staff utilization",
    "Predictable scaling costs",
    "Executive-ready reporting",
  ],
};

export type ProcessStep = {
  title: string;
  description: string;
  accentColor: string;
  image: string;
};

export const processSteps: ProcessStep[] = [
  {
    title: "Analyze",
    description:
      "Assess systems, workflows, and bottlenecks to define a clear path to measurable ROI.",
    accentColor: "bg-orange-500",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=800&fit=crop",
  },
  {
    title: "Design",
    description:
      "Architecture and UX aligned to clinical and billing teams—before a single line of code.",
    accentColor: "bg-cody-blue",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=800&fit=crop",
  },
  {
    title: "Build",
    description:
      "Iterative delivery with testing, security reviews, and stakeholder checkpoints throughout.",
    accentColor: "bg-emerald-500",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=800&fit=crop",
  },
  {
    title: "Optimize",
    description:
      "Continuous improvement on performance, automation coverage, and operational metrics.",
    accentColor: "bg-cody-cyan",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=800&fit=crop",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Cody Dynamics helped us cut prior-auth turnaround by nearly half. Our team finally has bandwidth to focus on complex cases instead of chasing status updates.",
    name: "Jordan Lee",
    role: "VP Revenue Cycle, Regional Health Network",
  },
  {
    quote:
      "The platform integrated cleanly with our billing stack. Recovered revenue exceeded projections within the first two quarters of go-live.",
    name: "Sarah Mitchell",
    role: "Director of RCM, MedCorp Health",
  },
  {
    quote:
      "What stood out was how they tied every technical decision back to KPIs we already tracked. No vanity features—just outcomes.",
    name: "David Chen",
    role: "CIO, CarePartners Alliance",
  },
];

export const teamInsightsContent = {
  blocks: [
    {
      title: "Team",
      description:
        "Senior engineers, architects, and healthcare domain specialists embedded with your stakeholders from discovery through launch.",
    },
    {
      title: "Recordings",
      description:
        "Session recordings and documentation keep knowledge in your organization—so transitions and audits never depend on tribal memory.",
    },
    {
      title: "Key reasons",
      description:
        "Proven delivery methodology, healthcare-specific expertise, and platforms built to evolve as payer rules and volumes change.",
    },
  ],
};

export const footerCtaContent = {
  title: "Ready to transform your revenue cycle?",
};

export const imageUrls = {
  heroCollab:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop",
  vrIllustration:
    "/images/tenology-person.png",
  boardroom:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=700&fit=crop",
};
