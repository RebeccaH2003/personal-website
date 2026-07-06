"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { EXPERIENCES } from "./experiences";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Resume", href: "/rebecca_resume.pdf" },
  { label: "Work Experiences", href: "/work" },
  { label: "Projects", href: "/project" },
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
          {EXPERIENCES.map((exp) => {
            const visibleBullets = exp.bullets.slice(0, 2);

            return (
              <article
                key={exp.slug}
                className="rounded-2xl border border-neutral-300 bg-white/70 p-6 backdrop-blur"
              >
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold leading-snug">
                    {exp.org}
                  </h2>
                  <p className="text-base text-neutral-800">{exp.role}</p>
                  <div className="text-sm text-neutral-600">
                    {exp.dates}
                  </div>
                </div>

                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-neutral-800">
                  {visibleBullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>

                <Link
                  href={`/work/${exp.slug}`}
                  className="mt-4 inline-flex rounded-xl border border-neutral-400 bg-neutral-100 px-4 py-2 text-sm transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-white"
                >
                  Read more
                </Link>
              </article>
            );
          })}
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
