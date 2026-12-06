export type Service = {
  slug: string;
  title: string;
  tagline: string;
  intro: string;
  offerings: string[];
};

export const services: Service[] = [
  {
    slug: "business-solutions",
    title: "Business Solutions",
    tagline: "Practical systems that help local businesses run better.",
    intro:
      "We help shops, offices and organisations in Skardu and nearby areas organise their daily operations and grow with simple, reliable tools.",
    offerings: [
      "Business process review and improvement",
      "Billing, inventory and record-keeping setup",
      "Business websites and online presence",
      "Digital tools for teams and customers",
    ],
  },
  {
    slug: "it-software",
    title: "IT & Software",
    tagline: "Websites, apps and dependable IT support.",
    intro:
      "From a simple website to a custom web or mobile application, we design and build software that is clean, fast and easy to maintain.",
    offerings: [
      "Website and web application development",
      "Mobile app development",
      "Custom software and dashboards",
      "IT setup, networking and support",
    ],
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    tagline: "Save time by automating repetitive work.",
    intro:
      "We apply modern AI tools and automation to reports, communication and routine tasks, so your team can focus on work that matters.",
    offerings: [
      "Workflow and report automation",
      "AI assistants and chat tools",
      "Document and data processing",
      "Staff guidance on practical AI use",
    ],
  },
  {
    slug: "data-analytics",
    title: "Data & Analytics",
    tagline: "Turn your records into clear decisions.",
    intro:
      "We organise scattered data into clean dashboards and reports that show what is happening and what needs attention.",
    offerings: [
      "Excel and database design",
      "Dashboards and performance reporting",
      "Data cleaning and consolidation",
      "Monitoring and trend analysis",
    ],
  },
  {
    slug: "engineering-energy",
    title: "Engineering & Energy",
    tagline: "Electrical, hydro and solar expertise for the region.",
    intro:
      "Our engineering background covers power systems, hydropower and renewable energy, applied to the needs of Gilgit-Baltistan.",
    offerings: [
      "Energy audits and load optimisation",
      "Solar PV system design and feasibility studies",
      "Hydropower and power-system studies",
      "Energy monitoring and reporting systems",
    ],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    tagline: "Technical consulting, reports and training.",
    intro:
      "We provide dependable professional support for technical documentation, project planning and capacity building.",
    offerings: [
      "Technical consulting and advisory",
      "Reports, proposals and feasibility documents",
      "Project planning and supervision support",
      "Training and workshops",
    ],
  },
];

export const serviceSlugs = services.map((s) => s.slug);

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
