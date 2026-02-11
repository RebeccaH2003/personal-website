"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Resume", href: "/rebecca_resume.pdf" },
  { label: "Work Experiences", href: "/work" },
  { label: "Projects", href: "/project" },
];

const EXPERIENCES = [
  {
    org: "Ontario Public Service",
    role: "Junior Technical Analyst",
    dates: "September 2025 - December 2025",
    bullets: [
      "Built automated end-to-end tests for internal web applications using Playwright (TypeScript).",
      "Developed and maintained test scripts covering user login, filter selections, form validation, and Excel import/export flows.",
      "Performed accessibility testing to support WCAG compliance and improve usability.",
      "Collaborated with QA and development teams to identify defects and document test cases.",
    ],
  },
  {
    org: "Ministry of Education",
    role: "I&IT QA Analyst",
    dates: "September 2023 - April 2024",
    bullets: [
      "Configured and managed Azure DevOps pipelines to automate release and deployment to virtual machines, triggered by Bitbucket commits, supporting CI/CD workflows.",
      "Debugged and completed features in the AIDA web application, enabling item listing uploads from selected categories stored in MongoDB (Java).",
      "Integrated Azure Active Directory (AD) authentication into an automated testing tool to securely log in to internal search systems.",
    ],
  },
];

export default function WorkPage() {
    const pathname = usePathname();
  return (
    <main className="min-h-screen bg-neutral-200 px-4 py-10 text-neutral-900 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Top: name + nav */}
        <header className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Rebecca Huang
            </h1>
            <p className="text-sm text-neutral-700">
              CS @ UTSC · Statistics · Software Engineering Stream
            </p>
          </div>

          {/* Mobile-friendly nav: horizontal scroll on small screens */}
          <nav
            className="
              -mx-4 px-4
              flex gap-2 overflow-x-auto pb-1
              sm:mx-0 sm:px-0 sm:overflow-visible sm:pb-0
            "
          >
            {NAV.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    "shrink-0 px-5 py-2 text-sm",
                    "rounded-full",
                    "border",
                    "transition",
                    "focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-neutral-200",
                    isActive
                      ? "bg-neutral-400 text-neutral-900 border-neutral-400"
                      : "bg-neutral-100 hover:bg-white border-neutral-400 text-neutral-900",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}

          </nav>
        </header>

        {/* Header */}
        <header className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Work Experience
          </h1>
          {/* <p className="max-w-2xl text-sm leading-7 text-neutral-700">
            Internships / co-op roles focused on QA automation, CI/CD, debugging,
            and accessibility.
          </p> */}

          {/* <div className="pt-2">
            <a
              href="/rebecca_resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-xl border border-neutral-400 bg-neutral-100 px-4 py-2 text-sm hover:bg-white transition"
            >
              Open PDF Resume →
            </a>
          </div> */}
        </header>

        {/* Timeline list */}
        <section className="space-y-6">
          {EXPERIENCES.map((exp) => (
            <article
              key={`${exp.org}-${exp.role}`}
              className="rounded-2xl border border-neutral-300 bg-white/70 p-6 backdrop-blur"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold">
                    {exp.org} —{" "}
                    <span className="font-medium">{exp.role}</span>
                  </h2>
                </div>
                <div className="text-sm text-neutral-600 sm:text-right">
                  {exp.dates}
                </div>
              </div>

              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-neutral-800">
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        {/* Footer
        <footer className="pt-2 text-sm text-neutral-600">
          <a className="underline underline-offset-4" href="/">
            ← Back to Home
          </a>
        </footer> */}
      </div>
    </main>
  );
}
