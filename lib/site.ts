/**
 * All site copy lives here (projects live in content/projects/*.md).
 * Components read from this file and never hard-code content.
 *
 * Rules (see PLAN.md):
 * - Contact is email and LinkedIn only. No phone number, no street address.
 * - CKLY's stores stay anonymous: never name or link them.
 * - Only facts Betty has confirmed. Leave a TODO where something is missing.
 */

export type Where = "commercial" | "deakin";

/**
 * Public address, used by metadata, sitemap and robots.
 * Order: NEXT_PUBLIC_SITE_URL (set this for a custom domain) → Vercel's
 * production domain (provided automatically at build) → localhost.
 */
const configuredUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);
const siteUrl = configuredUrl ?? "http://localhost:3100";

// Outside Vercel, a production build would publish localhost in canonical
// links, the sitemap and share images. Warn at build time (server only).
if (!configuredUrl && process.env.NODE_ENV === "production" && typeof window === "undefined") {
  console.warn(
    "\n⚠  NEXT_PUBLIC_SITE_URL is not set: canonical URLs, sitemap.xml and share images will point to http://localhost:3100.\n" +
      "   Set it to the live address (e.g. https://bettycheng.dev) before deploying anywhere other than Vercel.\n",
  );
}

export const site = {
  url: siteUrl.replace(/\/$/, ""),
  lang: "en-AU",
} as const;

export const profile = {
  /** Display name: preferred first name + surname (Cheng). */
  name: "Betty Cheng",
  /** Legal name, shown once in small text so it matches résumé and official documents. */
  legalName: "Yuen Yi Cheng",
  role: "Full-stack developer",
  location: "Melbourne",
  availability: "Open to full-time, graduate and internship roles",
  lookingFor: ["Full-time", "Graduate programs", "Internships"],
  pitch: [
    { text: "4+ years", strong: true },
    { text: " building business systems in Hong Kong, across " },
    { text: "e-commerce and property tech", strong: true },
    { text: ". I've built RESTful APIs, designed database schemas and integrated payments for multi-regional online stores, and at a large property agency I worked with high-volume listing data, internal agent tools and CI/CD pipelines. Now doing a " },
    { text: "Master of IT at Deakin", strong: true },
    { text: "." },
  ],
  seo: {
    title: "Betty Cheng · Full-stack developer",
    description:
      "Full-stack software developer in Melbourne with 4+ years of experience in e-commerce and property tech: RESTful and GraphQL APIs, database design, payment gateway integration, internal tools and CI/CD (PHP, TypeScript, React, Node.js, Docker, Jenkins, Kubernetes, AWS). Master of IT at Deakin University.",
  },
} as const;

export const links = {
  email: "yycbetty14@gmail.com",
  linkedin: "https://www.linkedin.com/in/yuen-yi-cheng-763131178/",
  github: "https://github.com/bettycheng14",
  /**
   * Résumé PDF in /public. Leave null until a copy WITHOUT the phone number
   * exists; the button only shows when this is set. e.g. "/Betty-Cheng-Resume.pdf"
   */
  resume: null as string | null,
} as const;

export const nav = [
  { id: "highlights", label: "Highlights" },
  { id: "experience", label: "Experience" },
  { id: "deakin", label: "Academic projects" },
  { id: "stack", label: "Tech stack" },
  { id: "education", label: "Education" },
] as const;

/** Sections tracked by the floating progress rail, in page order. */
export const progressSections = [...nav, { id: "contact", label: "Contact" }] as const;

export const backToTopLabel = "Back to top";

/**
 * Phase 1 tech lookup. A topic groups synonyms; evidence is derived from
 * `experience` and the project Markdown files, never written here.
 * Terms are matched case-insensitively on word boundaries.
 */
export const lookup = {
  label: "Has Betty used…?",
  placeholder: "Try Jenkins, GraphQL, Docker…",
  quickPicks: ["CI/CD", "Kubernetes", "React", "Payments", "TypeScript", "Cloud"],
  emptyHint: "Not on my record yet. Try one of these:",
  emptySuggestions: ["Docker", "APIs", "Databases"],
} as const;

export const lookupTopics: { label: string; terms: string[]; aliases?: string[] }[] = [
  { label: "CI/CD", aliases: ["cicd", "ci", "cd", "devops"], terms: ["ci/cd", "jenkins", "github actions", "cloud build", "pipeline", "canary"] },
  { label: "Kubernetes", aliases: ["k8s"], terms: ["kubernetes", "k8s", "kubectl", "gke", "aks"] },
  { label: "React", terms: ["react"] },
  { label: "Payments", aliases: ["payment", "payment gateway"], terms: ["payment", "payments", "naverpay", "stripe", "checkout"] },
  { label: "TypeScript", aliases: ["ts"], terms: ["typescript"] },
  { label: "Cloud", aliases: ["cloud computing"], terms: ["aws", "s3", "gcp", "google cloud", "cloud run", "azure", "gke", "aks"] },
  { label: "Docker", terms: ["docker", "dockerfile", "docker compose", "containerised"] },
  { label: "APIs", aliases: ["api"], terms: ["api", "apis", "rest", "restful", "graphql", "swagger"] },
  { label: "Databases", aliases: ["database", "db", "dbs"], terms: ["database", "databases", "mariadb", "ms sql", "sql", "mongodb", "postgresql", "typeorm", "mongoose", "schema", "schemas", "listing data"] },
  { label: "PHP", terms: ["php", "magento", "cakephp"] },
  { label: "Node.js", aliases: ["node", "nodejs"], terms: ["node.js", "node", "express"] },
  { label: "Python", terms: ["python", "flask", "pytest"] },
  { label: "Testing", aliases: ["test", "tests", "qa"], terms: ["test", "tests", "tested", "testing", "jest", "mocha", "pytest", "selenium", "tdd"] },
  { label: "Security", terms: ["jwt", "bcrypt", "oidc", "trivy", "sonarqube", "user roles", "authentication"] },
  { label: "Monitoring", terms: ["monitoring", "monitored", "prometheus", "grafana", "log analytics", "rollouts"] },
];

/**
 * Top of the content column. Titles are recruiter keywords, not product names;
 * figures go in the label. `company` + `start` identify the role each links to.
 */
export const highlights = [
  { title: "Payment gateway integration", label: "Integrated NaverPay checkout and express checkout into Magento for a new Korean-region store", company: "CKLY Trading", start: "2022-07" },
  { title: "Developer experience", label: "30% faster onboarding with one shared Docker dev environment", company: "Midland ICI", start: "2023-07" },
  { title: "CI/CD across environments", label: "Maintained Jenkins pipelines for 10+ repositories across dev, UAT and production", company: "Midland ICI", start: "2023-07" },
] as const;

/** Tech stack matrix: one row per category, split by where it was used. */
export const stack: { category: string; commercial: string[]; deakin: string[] }[] = [
  { category: "Languages", commercial: ["PHP", "JavaScript", "TypeScript", "SQL"], deakin: ["JavaScript", "Python", "C#", "Java"] },
  { category: "Frameworks", commercial: ["React", "Node.js", "Magento (MVC)", "CakePHP", "TypeORM"], deakin: ["React", "Express", "Flask", "Vite"] },
  { category: "Data", commercial: ["MariaDB", "MS SQL", "Power BI"], deakin: ["MongoDB", "Mongoose", "PostgreSQL"] },
  { category: "APIs & security", commercial: ["REST APIs", "GraphQL", "JWT", "Role-based access", "NaverPay"], deakin: ["Swagger / OpenAPI", "Sessions", "bcrypt", "Stripe"] },
  { category: "DevOps & cloud", commercial: ["Jenkins", "CI/CD (dev · UAT · prod)", "Docker", "Kubernetes (kubectl)", "AWS S3"], deakin: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Terraform", "GCP", "Azure"] },
  { category: "Testing & quality", commercial: ["Refactoring"], deakin: ["Jest", "Mocha", "Pytest", "Selenium", "SonarQube", "Trivy", "Prometheus", "Grafana"] },
];

/** Role bullets: wrap key phrases in **double asterisks** to bold them; figures like 30% and 10+ are bolded automatically. */
export type Role = {
  title: string;
  company: string;
  context: string;
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  points: string[];
  stack: string[];
};

/** Dates follow the résumé. Most recent first. */
export const experience: Role[] = [
  {
    title: "Analyst Programmer",
    company: "Midland ICI",
    context: "commercial property",
    start: "2023-07",
    end: "2025-06",
    points: [
      "Cut onboarding time by 30% by reworking the team's **Dockerfile** into one consistent dev environment.",
      "Maintained **Jenkins CI/CD pipelines** for 10+ project and API repositories across **dev, UAT and production** environments.",
      "Enhanced **internal tools** that property agents use to search listings and manage each listing through its workflow.",
      "Handled **high-volume property listing data** and the database behind it.",
      "Developed features across a **PHP GraphQL API** and a **React** frontend (full-stack).",
      "Monitored **Kubernetes** deployments on **AWS** (rollouts, pod status, load balancers) with kubectl, and stored documents in **Amazon S3**.",
    ],
    stack: ["PHP", "GraphQL", "React", "Docker", "Jenkins", "Kubernetes", "AWS S3"],
  },
  {
    title: "Analyst Programmer",
    company: "CKLY Trading",
    context: "multi-regional e-commerce",
    start: "2022-07",
    end: "2023-07",
    points: [
      "Integrated **NaverPay checkout and express checkout** into Magento for the new Korean-region store, handling payment actions in frontend and backend.",
      "Designed and maintained **database schemas** for the multi-regional stores and their back-office (orders, stock, products).",
      "Built **RESTful APIs in TypeScript** with TypeORM and MariaDB, and integrated them with the frontend.",
      "Secured APIs and data with **JWT authentication and role-based access control**.",
      "Refactored existing code to improve readability and maintainability.",
      "Collaborated with UI/UX designers and business teams on user and business flows.",
    ],
    stack: ["TypeScript", "Node.js", "TypeORM", "MariaDB", "Magento", "NaverPay", "REST", "JWT"],
  },
  {
    title: "Programmer",
    company: "CKLY Trading",
    context: "multi-regional e-commerce",
    start: "2021-04",
    end: "2022-07",
    points: [
      "Improved the e-commerce customer experience by delivering **promotion events** such as flash sales, holiday campaigns and coupon codes.",
      "Developed custom **Magento modules and models** following the MVC pattern.",
      "Built **RESTful CRUD APIs** with **CakePHP** and its ORM.",
    ],
    stack: ["Magento", "PHP", "CakePHP", "JavaScript"],
  },
  {
    title: "Assistant Officer, Application Support",
    company: "HK Productivity Council",
    context: "",
    start: "2020-10",
    end: "2021-03",
    points: [
      "Built **internal approval forms** that streamlined department workflows.",
      "Wrote **MS SQL** queries and built regular **Power BI** reports.",
      "Provided **application support** and troubleshooting for internal systems and staff requests.",
    ],
    stack: ["MS SQL", "Power BI"],
  },
];

/** Deakin Master of IT units (from Betty's unit list, 2 Dec 2026). Projects show "code · name". */
export const deakinUnits: Record<string, string> = {
  SIT374: "Capstone Team Project (A)",
  SIT707: "Software Quality and Testing",
  SIT722: "Software Deployment and Operation",
  SIT725: "Applied Software Engineering",
  SIT726: "Information Technology Innovations and Entrepreneurship",
  SIT737: "Cloud Native Application Development",
  SIT740: "Research and Development in Information Technology",
  SIT753: "Professional Practice in IT",
  SIT771: "Object Oriented Development",
  SIT772: "Database Fundamentals",
  SIT773: "Software Requirements Analysis and Modelling",
  SIT774: "Web Technologies and Development",
};

export const education = [
  { degree: "Master of Information Technology", school: "Deakin University", start: "2025", end: "2027", note: "Expected graduation: July 2027" },
  { degree: "B.Eng, Industrial Engineering & Engineering Management", school: "Hong Kong University of Science and Technology", start: "2017", end: "2020" },
  { degree: "Associate Degree of Engineering, Computer Science", school: "HKU SPACE Community College", start: "2015", end: "2017" },
] as const;

export const contact = {
  heading: "Let's talk",
  line: "Looking for developer roles in Melbourne.",
  sub: "Full-time, graduate programs and internships.",
} as const;

/** 404 page copy (Phase 4 mascot was skipped; the cloud theme carries it). */
export const notFoundPage = {
  title: "This page floated away.",
  body: "The link may be old, or the page has moved. Let's get you back on solid ground.",
} as const;

/** "2023-07" → "2023". Keeps the timeline compact. */
export function year(ym: string) {
  return ym.slice(0, 4);
}
