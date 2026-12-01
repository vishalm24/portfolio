// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Vishal Murudkar",
  initials: "VM",
  role: "Software Developer",
  location: "Mumbai, India",
  email: "vishalmurudkar24@gmail.com",
  linkedin: "https://linkedin.com/in/vishal-murudkar",
  github: "https://github.com/vishalm24",
  resume: "/Vishal_Murudkar_Resume.pdf",
  status: "Open to new roles · Mumbai, India",
  intro:
    "Associate Software Developer at Nimap Infotech, building enterprise CRM and HRMS applications with ASP.NET Core, SQL Server and React. I like owning a feature end to end: the stored procedure, the API, and the screen people actually use.",
  floatingSkills: "C# · SQL · React",
};

export const stats = [
  { value: "2", suffix: "+", label: "Years building" },
  { value: "4", label: "Projects delivered" },
  { value: "PG-DAC", label: "CDAC trained" },
];

export const ticker = [
  "C#",
  "ASP.NET Core",
  "SQL Server",
  "React",
  "TypeScript",
  "Entity Framework Core",
  "Redux Toolkit",
  "Next.js",
  "Tailwind CSS",
  "Web API",
  "LINQ",
  "IIS",
];

export const primarySkill = {
  label: "PRIMARY",
  badge: "CORE STRENGTH",
  title: "Backend & APIs with .NET",
  text: "RESTful ASP.NET Core Web APIs that carry real business logic: CRM sales flows, attendance, leave and audit history, with data access through Entity Framework Core and ADO.NET.",
  tags: ["C#", "ASP.NET Core", "Web API", "EF Core", "LINQ", "ADO.NET", "JWT"],
};

export const flow = {
  title: "From SQL to screen",
  caption: "DATABASE → API → UI",
  steps: [
    {
      step: "01 · DATABASE",
      title: "SQL Server",
      text: "Stored procedures with CTEs, temp tables and dynamic SQL for complex workflows.",
    },
    {
      step: "02 · API",
      title: "ASP.NET Core",
      text: "Secure Web APIs that validate, apply business rules and shape the data.",
    },
    {
      step: "03 · UI",
      title: "React / Next + RTK",
      text: "Reusable components with cached data fetching, tables, filters and forms.",
    },
  ],
};

export const otherSkills = [
  {
    label: "DATA",
    title: "Databases",
    text: "Designing and tuning SQL Server stored procedures that keep data consistent and queries maintainable.",
    tags: ["SQL Server", "MySQL", "T-SQL", "SSMS"],
  },
  {
    label: "INTERFACE",
    title: "Frontend",
    text: "Responsive interfaces built from Figma, plus Angular-to-React migrations with reusable component libraries.",
    tags: ["React", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Material UI", "Next.js"],
  },
  {
    label: "DELIVERY",
    title: "Tooling & deployment",
    text: "Shipping to IIS, debugging production issues, and keeping APIs documented and tested.",
    tags: ["Git", "GitHub", "GitLab", "Postman", "Swagger", "IIS"],
  },
];

// Newest job first. The hero badge shows "RECENTLY · <company of the first job>".
export const jobs = [
  {
    role: "Associate Software Developer",
    company: "Nimap Infotech",
    location: "Mumbai, India",
    dates: "Feb 2025 — Present",
    points: [
      "Develop and maintain ASP.NET Core Web APIs for enterprise applications, with data access through Entity Framework Core and ADO.NET.",
      "Design and optimize SQL Server stored procedures that support business workflows and protect data integrity.",
      "Deliver features across the stack: backend services, database changes and React + TypeScript integrations.",
      "Contribute to frontend modernization with reusable React components and REST integration via RTK Query.",
      "Deploy and maintain applications on IIS, troubleshoot production issues and ship enhancements and fixes.",
    ],
  },
];

/** Hero badge: always "RECENTLY", with the newest job's company. */
export const workBadge = {
  label: "RECENT",
  company: jobs[0].company,
};

export const education = [
  { tag: "POST GRADUATE", title: "PG Diploma in Advanced Computing (PG-DAC)", org: "CDAC" },
  { tag: "DEGREE", title: "B.E. Mechanical Engineering", org: "University of Mumbai" },
  { tag: "DIPLOMA", title: "Diploma in Mechanical Engineering", org: "MSBTE" },
];

export type Tone = "full" | "back" | "front";

export const projects: {
  n: string;
  type: string;
  tone: Tone;
  title: string;
  text: string;
  points: string[];
  stack: string[];
}[] = [
  {
    n: "01",
    type: "FULL-STACK · ENTERPRISE",
    tone: "full",
    title: "Field Force Connect",
    text: "A CRM and HRMS platform covering sales operations, attendance, leave management, audit history and location-based policies.",
    points: [
      "Optimized stored procedures using CTEs, temp tables and dynamic SQL",
      "Helped migrate frontend modules from Angular to React",
    ],
    stack: ["ASP.NET Core", "React", "SQL Server", "JWT"],
  },
  {
    n: "02",
    type: "BACKEND · TOOLING",
    tone: "back",
    title: "Storage Optimization Utility",
    text: "A console app that reconciles database records with files on disk to find orphaned resources and keep storage consistent.",
    points: [
      "Automated storage validation, removing manual clean-up",
      "Efficient processing for large datasets",
    ],
    stack: ["C#", ".NET", "SQL Server"],
  },
  {
    n: "03",
    type: "FRONTEND",
    tone: "front",
    title: "Bus Advertisement",
    text: "Campaign, purchase order, printer and mounter management for an outdoor advertising business, built from Figma designs.",
    points: [
      "Dynamic forms and data tables with search, filter, sort and pagination",
      "API caching and state with RTK Query",
    ],
    stack: ["React", "TypeScript", "RTK Query", "Material UI"],
  },
  {
    n: "04",
    type: "FRONTEND · MIGRATION",
    tone: "front",
    title: "Freedom Through Education",
    text: "Library and school management modules, migrated from Angular to React while keeping existing functionality intact.",
    points: [
      "Responsive modules built from provided designs",
      "Reusable components and REST integration with Axios",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Axios"],
  },
];
