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
  lede: "I validate web and mobile applications, APIs, embedded systems, and connected technology platforms. I partner with product and engineering teams in Agile and Scrum to strengthen development workflows, clarify requirements, and support stable, high-quality software releases.",
  aboutHeading: "I like knowing it actually works.",
  about: {
    left: [
      "I have extensive experience validating web and mobile applications, APIs, embedded systems, and connected technology platforms in diverse software environments.",
      "Troubleshooting, debugging, root‑cause analysis, and defect resolution are where the time goes. I evaluate code changes, validate fixes, and use AI‑assisted development tools to accelerate testing, and I work in English and Spanish.",
    ],
    right: [
      "I also run T&T 8 Concepts. I build websites, web apps, mobile apps, and CRMs for businesses with AI‑assisted coding, Astro, Git, and GitHub.",
      "Every release gets tested before it goes out, including Playwright (TypeScript) end‑to‑end tests on the live sites.",
    ],
  },
  tools:
    "Postman, Swagger/OpenAPI, Playwright (TypeScript), Git, Visual Studio (adapts to any IDE), GitHub Actions and GitLab CI/CD (adapts to any CI/CD), Jira (including Zephyr for test management), Agile methodologies.",
  certification: "Learn AI Coding Certificate, Boot.dev.",
  experienceHeading: "From the defect to the release.",
  roles: [
    {
      company: "WEX Field Service Management (Payzerware)",
      place: "Charlotte, NC",
      dates: "2020 – 2026",
      title: "Senior QA Analyst | Integration Engineer",
      summary:
        "I led quality assurance and integration testing for web and mobile applications supporting field service management, validating functionality from requirements and development through regression, user acceptance, and release. I ran API testing in Postman and Swagger/OpenAPI, and built automated Postman API test collections that turned manual endpoint checks into repeatable runs across three environments. I reproduced defects, isolated root causes, and validated fixes, used AI‑assisted development tools to review code changes and write targeted test cases, checked builds with GitHub Actions and GitLab CI/CD, and managed defects in Jira with product and engineering in Agile/Scrum.",
    },
    {
      company: "T&T 8 Concepts",
      dates: "2026 – Present",
      title: "Founder / Developer",
      summary:
        "I build websites, web apps, mobile apps, and CRMs for businesses with AI‑assisted coding, Astro, Git, and GitHub. I test every release, including Playwright (TypeScript) end‑to‑end tests on the live sites.",
    },
    {
      company: "Revelex",
      place: "Boca Raton, FL",
      dates: "2016 – 2020",
      title: "Quality Assurance Analyst",
      summary:
        "I supported the full software development lifecycle, from requirements and feature design through testing, defect resolution, and user acceptance. I designed and maintained test plans and test cases, ran functional, unit, system, and regression testing, investigated and isolated defects, and used automated testing to improve coverage. I also collaborated with front‑end developers on client‑facing websites and the design of a new email delivery tool.",
    },
    {
      company: "ARRIS (currently CommScope)",
      place: "Boca Raton, FL",
      dates: "2011 – 2016",
      title: "Software Automation Engineer",
      summary:
        "I developed, executed, and maintained software test cases for product verification, quality assurance, and release validation. I designed test scenarios, ran manual and regression testing, and validated software upgrades, service authorization, and provisioning across set‑top box, IPTV, and wireless gateway platforms.",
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
    "I'm open to work and open to conversations about testing, integration, or a build that needs to ship clean. Email me at amsofo@gmail.com.",
};
