export const EXPERIENCES = [
  {
    slug: "junior-technical-analyst-coop",
    org: "Ministry of Public and Business Service Delivery and Procurement",
    role: "Junior Technical Analyst Co-op",
    dates: "September 2025 - December 2025",
    bullets: [
      "Worked on quality assurance for large-scale web applications in a government environment.",
      "Focused on functional testing, accessibility compliance, and end-to-end test automation.",
    ],
    details: [
      {
        title: "Quality Assurance Testing",
        body: "Reviewed user stories and turned them into test cases with clear expected results. I executed functional testing, logged and tracked defects in Azure DevOps, and joined defect triage discussions with developers to help verify fixes and clarify reproduction steps.",
      },
      {
        title: "Accessibility Testing",
        body: "Tested web pages against WCAG 2.0 and 2.1 requirements using Axe, WAVE, and NVDA. I identified accessibility issues, documented them by WCAG criterion, and helped make sure the applications were more usable for people using screen readers and other assistive technologies.",
      },
      {
        title: "Test Automation",
        body: "Built end-to-end automated test flows using Playwright and TypeScript. The tests covered common user actions such as login, sign-up, form completion, field validation, and file upload/download. I also added the scripts to the existing testing pipeline so repetitive scenarios could be run more consistently.",
      },
    ],
    skills: [
      "Playwright",
      "TypeScript",
      "Azure DevOps",
      "Axe",
      "WAVE",
      "NVDA",
      "WCAG 2.0 / 2.1",
      "Functional Testing",
      "Defect Tracking",
      "Test Case Design",
    ],
  },
  {
    slug: "iit-qa-analyst",
    org: "Ministry of Education, Ontario Public Service",
    role: "I&IT QA Analyst Co-op",
    dates: "September 2023 - April 2024",
    bullets: [
      "Supported quality assurance, automation, and internal application maintenance for several education-related systems and search tools.",
      "Worked on regression testing, defect investigation, deployment automation, database-related tasks, and feature support across Java- and MongoDB-based applications.",
    ],
    details: [
      {
        title: "Quality Assurance & Regression Testing",
        body: "Created and executed regression test cases in ALM for internal web applications, including document management and search platforms. I logged defects, investigated unexpected results, collaborated with team members on fixes, and verified application behaviour before releases.",
      },
      {
        title: "Search Engine Testing & Automation",
        body: "Maintained and tested internal search engines by comparing search results between different versions of the applications. I worked with an automated testing framework built with Maven to save query results and identify unexpected differences after code or configuration changes. One project involved supporting secure Azure Active Directory login in the automated testing flow, so that authenticated pages could be tested as part of regression testing.",
      },
      {
        title: "Application Development & Maintenance",
        body: "Contributed to the AIDA web application, which organized and searched document data. I helped debug functionality related to listing and posting files from selected MongoDB categories using Java, and supported testing for document creation, editing, deletion, and reporting features.",
      },
      {
        title: "DevOps, Deployment & Automation",
        body: "Configured and maintained Azure DevOps pipelines that automated build and deployment processes to virtual machines based on Bitbucket branch commits. I also helped troubleshoot a pipeline issue caused by account connection problems and restored the workflow.",
      },
      {
        title: "Document Processing & Database Support",
        body: "Worked on a document-processing tool that extracted information from PDF files and stored it in MongoDB. I updated code for compatibility with a newer MongoDB version, deployed the application to a virtual machine, and configured Task Scheduler to run the process automatically every 15 minutes.",
      },
    ],
    skills: [
      "Java",
      "MongoDB",
      "Azure DevOps",
      "Bitbucket",
      "Azure Active Directory",
      "Maven",
      "ALM",
      "CI/CD",
      "Regression Testing",
      "Virtual Machines",
      "Defect Tracking",
    ],
  },
];
