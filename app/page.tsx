"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";


import Image from "next/image";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Resume", href: "/rebecca_resume.pdf" },
  { label: "Work Experiences", href: "/work" },
  { label: "Projects", href: "/project" },
];

export default function Home() {
  const pathname = usePathname();

  return (
    <main className="min-h-screen bg-neutral-200 text-neutral-900">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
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

        {/* Main content */}
        <section className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[360px_1fr] lg:items-start">
          {/* Avatar: responsive sizing */}
          <div className="flex justify-center lg:justify-start">
            <div
              className="
                relative overflow-hidden rounded-full border-4 border-neutral-300 bg-neutral-100
                h-[220px] w-[220px]
                sm:h-[260px] sm:w-[260px]
                lg:h-[300px] lg:w-[300px]
              "
            >
              <Image
                src="/profile.jpg"
                alt="Profile photo"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* About */}
          <div className="space-y-6">
            <div>
              <h2 className="text-sm font-semibold tracking-[0.35em] text-neutral-700">
                ABOUT ME
              </h2>

              <div className="mt-4 max-w-2xl space-y-4 text-sm leading-7 text-neutral-800">
                <p>
                  I’m a recent graduate from the University of Toronto Scarborough, where I studied Computer Science in the Software Engineering Stream and Statistics.
                </p>
                <p>
                  My interests are in software engineering, QA automation, and building reliable systems. Through internships, open-source work, and academic projects, I’ve worked with Java, Python, JavaScript/TypeScript, React, Playwright, Azure DevOps, MongoDB, SQL, and CI/CD pipelines.
                </p>
                <p>
                  Currently, I’m looking for new graduate opportunities in software engineering, QA automation, and related technical roles.
                </p>
              </div>
            </div>

            {/* Education */}
            <section className="mt-10">
              <div className="mb-4 border-t border-neutral-400" />
              <h2 className="text-sm font-semibold tracking-[0.35em] text-neutral-700">
                EDUCATION
              </h2>

              <div className="mt-4 max-w-2xl space-y-2 text-sm leading-7 text-neutral-800">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <p className="font-semibold">
                    University of Toronto Scarborough
                  </p>
                  <p className="shrink-0 text-neutral-700 sm:text-right">
                    September 2021 - May 2026
                  </p>
                </div>
                <p>
                  Honours Bachelor of Science, High Distinction — Specialist in
                  Computer Science (Software Engineering Stream, Co-op); Major
                  in Statistics
                </p>
                <p className="text-neutral-700">
                  Dean’s List | Entrance Scholarship
                </p>
              </div>
            </section>
            {/* Contact */}
            <section className="mt-10">
              <div className="mb-4 border-t border-neutral-400" />

              <h2 className="mb-3 text-sm font-semibold tracking-[0.35em] text-neutral-700">
                CONTACT
              </h2>

              <div className="space-y-1 text-sm text-neutral-700">
                <p>
                  Email:{" "}
                  <a
                    href="mailto:jiaqi.huang2003@gmail.com"
                    className="underline underline-offset-4"
                  >
                    jiaqi.huang2003@gmail.com
                  </a>
                </p>
                <p>
                  GitHub:{" "}
                  <a
                    href="https://github.com/RebeccaH2003"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    https://github.com/RebeccaH2003
                  </a>
                </p>
                <p>
                  LinkedIn:{" "}
                  <a
                    href="https://www.linkedin.com/in/jia-qi-huang/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    https://www.linkedin.com/in/jia-qi-huang/
                  </a>
                </p>
              </div>
            </section>



            {/* Social: bigger tap targets on mobile */}
            {/* <div className="flex flex-wrap items-center gap-3">
              <SocialCircle label="GitHub" href="https://github.com/RebeccaH2003" icon="GH" />
              <SocialCircle label="LinkedIn" href="https://www.linkedin.com/jobs/" icon="Li" />
              <SocialCircle label="Email" href="mailto:jiaqi.huang2003@gmail.com" icon="Email" />
            </div> */}
          </div>


        </section>
      </div>
    </main>
  );
}

function SocialCircle({
  label,
  href,
  icon,
}: {
  label: string;
  href: string;
  icon: string;
}) {
  return (
    <a
      aria-label={label}
      title={label}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="
        grid h-11 w-11 place-items-center rounded-full
        border border-neutral-500 bg-neutral-100 text-sm font-semibold
        hover:bg-white transition
        focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-neutral-200
      "
    >
      {icon}
    </a>
  );
}
