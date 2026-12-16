/**
 * Copy for the Tony Sofo portfolio preview.
 *
 * Edit this file to change the words on the page.
 *
 * DRAFT — written for this preview, for Tony to review:
 * - description
 * - lede
 * - about.left and about.right
 * - experienceHeading
 * - roles[].summary (company, place, dates, and title are supplied facts)
 * - projectsHeading
 * - projects[].kicker
 * - contactLede
 *
 * Supplied drafts, used unchanged:
 * - now
 * - headline (highlight the word "connections")
 * - aboutHeading
 * - contactHeading
 *
 * The resume PDF shows a phone number, so there is no download button
 * and the PDF is not part of this project.
 */

export type Role = {
  company: string;
  place?: string;
  dates: string;
  title: string;
  summary: string;
  bullets?: string[];
};

export type Project = {
  kicker: string;
  name: string;
  summary: string;
  href?: string;
  featured?: boolean;
};

export const site = {
  name: "Tony Sofo",
  pageTitle: "Tony Sofo — Senior QA Analyst",
  role: "Senior QA Analyst | API Testing | Integration Engineer",
  location: "Charlotte, NC",
  year: "2026",
  email: "amsofo@gmail.com",
  linkedin: "https://www.linkedin.com/in/tony-sofo/",
  github: "https://github.com/madspeed485-spec",
  now: "Senior QA Analyst · API Testing · Integration Engineer · Charlotte, NC",
  headline: {
    before: "Testing the",
    highlight: "connections",
    after: "that keep software working.",
  },
  description:
    "Tony Sofo is a senior QA analyst and integration engineer in Charlotte, NC. He tests web and mobile apps, APIs, embedded systems, and connected platforms, and he builds software at T&T 8 Concepts.",
  lede: "Web and mobile applications, APIs, embedded systems, and connected technology platforms: that's what I validate. Alongside product and engineering teams in Agile and Scrum, the work strengthens development workflows, clarifies requirements, and supports stable, high-quality software releases.",
  aboutHeading: "I like knowing it actually works.",
  about: {
    left: [
      "Extensive experience validating web and mobile applications, APIs, embedded systems, and connected technology platforms in diverse software environments.",
      "Troubleshooting, debugging, root‑cause analysis, and defect resolution are where the time goes. Evaluating code changes, validating fixes, and using AI‑assisted development tools help accelerate testing. Bilingual in English and Spanish.",
    ],
    right: [
      "T&T 8 Concepts is where websites, web apps, mobile apps, and CRMs get built for businesses, using AI‑assisted coding, Astro, Git, and GitHub.",
      "Every release gets tested before it goes out, including Playwright (TypeScript) end‑to‑end tests on the live sites.",
    ],
  },
  tools:
    "Postman, Swagger/OpenAPI, Playwright (TypeScript), Git, Visual Studio (adapts to any IDE), GitHub Actions and GitLab CI/CD (adapts to any CI/CD), Jira (including Zephyr for test management), Agile methodologies.",
  certification: "Learn AI Coding Certificate, Boot.dev.",
  experienceHeading: "From the defect to the release.",
  roles: [
    {
      company: "T&T 8 Concepts",
      dates: "2026 – Present",
      title: "Founder / Developer",
      summary:
        "Builds websites, web apps, mobile apps, and CRMs for businesses with AI‑assisted coding, Astro, Git, and GitHub. Tests every release, including Playwright (TypeScript) end‑to‑end tests on the live sites.",
    },
    {
      company: "WEX Field Service Management (Payzerware)",
      place: "Charlotte, NC",
      dates: "2020 – 2026",
      title: "Senior QA Analyst | Integration Engineer",
      summary:
        "Conducted quality assurance and integration testing for web and mobile applications supporting field service management, validating functionality from requirements and development through regression, user acceptance, and release.",
      bullets: [
        "Executed API testing, using Postman and Swagger/OpenAPI, analyzing endpoints, request/response structures, and data contracts to validate functionality and identify integration issues.",
        "Developed automated Postman API test collections and scripts, converting manual endpoint checks into repeatable test executions across three environments.",
        "Performed hands-on technical troubleshooting, exercising application code paths, reproducing defects, isolating root causes, and validating fixes through repeatable test scenarios.",
        "Leveraged AI-assisted development tools to generate and refine code, review code changes, identify potential failure points, and translate findings into targeted test cases.",
        "Utilized Git-based development workflows and CI/CD pipelines, including GitHub Actions and GitLab CI/CD, to review code changes and validate builds prior to release.",
        "Managed defect identification, documentation, triage, and resolution through Jira while collaborating with product and engineering teams in Agile/Scrum environments to clarify acceptance criteria and ensure release quality.",
      ],
    },
    {
      company: "Revelex",
      place: "Boca Raton, FL",
      dates: "2016 – 2020",
      title: "Quality Assurance Analyst",
      summary:
        "Supported the full software development lifecycle, from requirements and feature design through testing, defect resolution, and user acceptance. Designed and maintained test plans and test cases, ran functional, unit, system, and regression testing, investigated and isolated defects, and used automated testing to improve coverage. Also collaborated with front‑end developers on client‑facing websites and the design of a new email delivery tool.",
    },
    {
      company: "ARRIS (currently CommScope)",
      place: "Boca Raton, FL",
      dates: "2011 – 2016",
      title: "Software Automation Engineer",
      summary:
        "Developed, executed, and maintained software test cases for product verification, quality assurance, and release validation. Designed test scenarios, ran manual and regression testing, and validated software upgrades, service authorization, and provisioning across set‑top box, IPTV, and wireless gateway platforms.",
    },
  ] as Role[],
  projectsHeading: "Sites that are live, and the tests on them.",
  projects: [
    {
      kicker: "Websites and apps",
      name: "T&T 8 Concepts",
      summary: "Websites and web apps for small businesses.",
      href: "https://tnt8concepts.com",
      featured: true,
    },
    {
      kicker: "Web app",
      name: "Charlotte Misfit Map",
      summary:
        "A web app built with Supabase, Mapbox, and Resend on Cloudflare Pages.",
      href: "https://map.charlottemisfits.com",
    },
    {
      kicker: "Event site",
      name: "Z’s at the Gap",
      summary: "An Astro event site.",
      href: "https://zsatthegap.com",
    },
    {
      kicker: "Testing",
      name: "Playwright testing",
      summary: "End‑to‑end TypeScript UI tests for the live sites.",
    },
  ] as Project[],
  contactHeading: "Let’s talk.",
  contactLede:
    "Open to work, and open to conversations about testing, integration, or a build that needs to ship clean. Email me at amsofo@gmail.com.",
};
