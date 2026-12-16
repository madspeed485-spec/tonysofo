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
  role: "Senior QA Analyst | Integration Engineer",
  location: "Charlotte, NC",
  year: "2026",
  email: "amsofo@gmail.com",
  linkedin: "https://www.linkedin.com/in/tony-sofo/",
  github: "https://github.com/madspeed485-spec",
  now: "Senior QA Analyst · Integration Engineer · Charlotte, NC",
  headline: {
    before: "Testing the",
    highlight: "connections",
    after: "that keep software working.",
  },
  description:
    "Tony Sofo is a senior QA analyst and integration engineer in Charlotte, NC. He tests web and mobile apps, APIs, embedded systems, and connected platforms, and he builds software at T&T 8 Concepts.",
  lede: "I validate web and mobile apps, APIs, embedded systems, and connected platforms. I work with product and engineering in Agile and Scrum, and I stay with a defect until the cause is clear and the fix holds.",
  aboutHeading: "I like knowing it actually works.",
  about: {
    left: [
      "Most of the job is checking that the pieces still work together after a change. That covers web and mobile apps, APIs, embedded systems, and connected platforms.",
      "I partner with product and engineering in Agile and Scrum. Troubleshooting, debugging, root‑cause analysis, and defect resolution are where the time goes. I use AI‑assisted development tools for code review and test design, and I work in English and Spanish.",
    ],
    right: [
      "I also run T&T 8 Concepts. I build websites, web apps, mobile apps, and CRMs for businesses with AI‑assisted coding, Astro, Git, and GitHub.",
      "Every release gets tested before it goes out, including Playwright (TypeScript) end‑to‑end tests on the live sites.",
    ],
  },
  tools:
    "Postman, Swagger/OpenAPI, Playwright (TypeScript), Git, Visual Studio, GitHub Actions, GitLab CI/CD, Jira (including Zephyr).",
  certification: "Learn AI Coding Certificate, Boot.dev, 2026.",
  experienceHeading: "From the defect to the release.",
  roles: [
    {
      company: "WEX Field Service Management (Payzerware)",
      place: "Charlotte, NC",
      dates: "May 2020 – Present",
      title: "Senior QA Analyst / Integration Engineer",
      summary:
        "I lead QA and integration testing for the web and mobile field service apps. API testing is in Postman and Swagger/OpenAPI, including automated Postman collections that run across three environments. I use AI‑assisted tools for code review and test design, check builds with GitHub Actions and GitLab CI/CD, and manage defects in Jira.",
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
      dates: "May 2016 – March 2020",
      title: "Quality Assurance Analyst",
      summary:
        "I wrote test plans and test cases, and ran functional, system, and regression testing. I investigated defects, used automated testing, and helped maintain client‑facing websites.",
    },
    {
      company: "ARRIS (now CommScope)",
      place: "Boca Raton, FL",
      dates: "August 2011 – May 2016",
      title: "Software Automation Engineer",
      summary:
        "Test cases covered set‑top box, IPTV, and wireless gateway platforms, with manual and regression testing.",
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
