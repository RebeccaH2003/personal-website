"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Resume", href: "/rebecca_resume.pdf" },
  { label: "Work Experiences", href: "/work" },
  { label: "Projects", href: "/project" },
];

const PROJECTS = [
  {
    title: "Apache Superset — Export Current View",
    subtitle: "open-source contribution",
    dates: "2025",
    bullets: [
      "Implemented a frontend feature to export filtered table data while the search box is enabled.",
      "Worked in TypeScript/React within Superset’s plugin architecture and chart components.",
      "Handled edge cases around filtering, pagination, and user interactions to match “what you see is what you export.”",
    ],
    links: [
      { label: "Pull Request", href: "https://github.com/apache/superset/pull/36281" }, // replace
    ],
  },
  {
    title: "Pintos File System",
    subtitle: "systems project",
    dates: "2025",
    bullets: [
      "Implemented inode growth with direct, indirect, and doubly-indirect block addressing.",
      "Added directory support and path navigation; improved synchronization for concurrent access.",
      "Debugged correctness issues under concurrent read/write tests and edge cases.",
    ],
    links: [],
  },
  {
    title: "UTSC Healthtech Platform",
    subtitle: "architecture project",
    dates: "2025",
    bullets: [
      "Designed system architecture scenarios (OAuth2 PKCE, nightly sync, multi-tenant services).",
      "Evaluated data storage options (lakehouse vs warehouse) with trade-offs for scale and query workloads.",
      "Produced diagrams and risk analysis focused on reliability and compliance constraints.",
    ],
    links: [],
  },
  // If you want to include older academic projects like your screenshot:
  {
    title: "Second-Hand Item Rental & Sales Platform",
    subtitle: "academic project",
    dates: "Jan 2025 – Apr 2025",
    bullets: [
      "Designed a UI prototype in Figma including login, dashboard, listings, orders, and profile flows.",
      "Implemented platform features including listings, transaction confirmation, and policy checks via REST APIs.",
      "Built a monitoring process using MongoDB + Node/Express to enforce platform compliance rules.",
    ],
    links: [],
  },
];


export default function ProjectsPage() {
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
            Technical Projects
          </h1>
          {/* <p className="max-w-2xl text-sm leading-7 text-neutral-700">
            Selected projects across open-source, systems, and architecture.
          </p> */}
        </header>

        {/* Project list */}
        <section className="space-y-6">
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className="rounded-2xl border border-neutral-300 bg-white/70 p-6 backdrop-blur"
            >
              {/* Title row */}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold">
                    {p.title}{" "}
                    <span className="font-medium text-neutral-600">
                      — {p.subtitle}
                    </span>
                  </h2>
                </div>
                <div className="text-sm text-neutral-600 sm:text-right">
                  {p.dates}
                </div>
              </div>

              {/* Bullets */}
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-neutral-800">
                {p.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              {/* Links */}
              {p.links.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl border border-neutral-400 bg-neutral-100 px-3 py-1.5 text-sm hover:bg-white transition"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              )}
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
