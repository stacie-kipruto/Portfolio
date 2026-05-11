import type { NavItem, Project, SkillCategory, SocialLink } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "About",    href: "#about"    },
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills"   },
  { label: "Contact",  href: "#contact"  },
];

export const PROJECTS: Project[] = [
  {
    id: "call-center",
    title: "Call Center Dashboard",
    description:
      "Interactive Power BI dashboard visualising agent performance, call volume, handling time, and customer satisfaction — enabling management to make real-time, data-driven decisions.",
    tech: ["Power BI", "Excel", "SQL"],
    github: "https://github.com/stacie-kipruto",
  },
  {
    id: "covid-analysis",
    title: "Global Health Trends — COVID-19",
    description:
      "Exploratory analysis of global COVID-19 infection and mortality trends using BigQuery. Built Tableau visualisations providing actionable insights for public health strategy.",
    tech: ["SQL", "BigQuery", "Tableau", "Excel"],
    github: "https://github.com/stacie-kipruto",
  },
  {
    id: "zuku-sentiment",
    title: "Zuku Customer Sentiment Analysis",
    description:
      "Analysed customer feedback on social media to assess sentiment toward Zuku ISP. Identified key areas for service improvement and delivered data-driven recommendations.",
    tech: ["Python", "Excel", "NLP"],
    github: "https://github.com/stacie-kipruto",
  },
  {
    id: "financial-analysis",
    title: "Financial Analysis & Liquidity Plan",
    description:
      "Evaluated organisational liquidity through cash flow, working capital, and financial ratio analysis. Proposed strategies to optimise financial stability and resource allocation.",
    tech: ["Excel", "Financial Modelling", "Ratio Analysis"],
    github: "https://github.com/stacie-kipruto",
  },
];

export const SKILLS: SkillCategory[] = [
  {
    category: "Visualisation & BI",
    items: ["Power BI", "Tableau", "Excel", "Dashboard Design"],
  },
  {
    category: "Database & Query",
    items: ["SQL", "BigQuery", "ETL Processes", "Data Modelling"],
  },
  {
    category: "Programming",
    items: ["Python", "R", "Pandas", "NumPy"],
  },
  {
    category: "Analytics",
    items: ["Data Cleaning", "Sentiment Analysis", "Trend Analysis", "Statistical Analysis", "SPSS"],
  },
  {
    category: "Methodology",
    items: ["Agile", "Waterfall", "QA Testing", "Test Planning", "UAT"],
  },
  {
    category: "Domains",
    items: ["Banking", "Agriculture", "Telecom", "Public Health"],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "GitHub",   url: "https://github.com/stacie-kipruto",      ariaLabel: "Stacey's GitHub"   },
  { name: "LinkedIn", url: "https://linkedin.com/in/stacie-kipruto", ariaLabel: "Stacey's LinkedIn" },
  { name: "Email",    url: "mailto:kiprutostacey@gmail.com",         ariaLabel: "Email Stacey"       },
];

export const PERSONAL = {
  name:     "Stacey Kipruto",
  initials: "SK",
  title:    "Data Analyst & BI Specialist",
  tagline:  "Turning complex datasets into actionable insights — from interactive dashboards to sentiment analysis — across banking, agriculture, and telecom.",
  email:    "kiprutostacey@gmail.com",
  phone:    "0451 444 194",
  location: "Campbelltown, NSW, Australia",
  github:   "https://github.com/stacie-kipruto",
};
