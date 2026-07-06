import Link from "next/link";
import { notFound } from "next/navigation";
import { EXPERIENCES } from "../experiences";

type WorkDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  const experience = EXPERIENCES.find((exp) => exp.slug === slug);

  if (!experience) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-neutral-200 px-4 py-8 text-neutral-900 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/work"
          className="inline-flex rounded-xl border border-neutral-400 bg-neutral-100 px-4 py-2 text-sm transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-neutral-200"
        >
          Return
        </Link>

        <article className="mt-8 rounded-2xl border border-neutral-300 bg-white/70 p-6 backdrop-blur sm:p-8">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              {experience.org}
            </h1>
            <p className="text-xl text-neutral-800">{experience.role}</p>
            <p className="text-sm text-neutral-600">
              {experience.dates}
            </p>
          </div>

          <section className="mt-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-600">
              Overview
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-neutral-800">
              {experience.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </section>

          {experience.details && (
            <section className="mt-8 border-t border-neutral-300 pt-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-600">
                What I worked on
              </h2>
              <div className="mt-4 space-y-5">
                {experience.details.map((detail) => (
                  <section key={detail.title} className="space-y-2">
                    <h3 className="text-base font-semibold text-neutral-900">
                      {detail.title}
                    </h3>
                    <p className="text-sm leading-7 text-neutral-800">
                      {detail.body}
                    </p>
                  </section>
                ))}
              </div>
            </section>
          )}

          {experience.skills && (
            <section className="mt-8 border-t border-neutral-300 pt-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-600">
                Tools &amp; Skills
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {experience.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-neutral-300 bg-neutral-100 px-3 py-1 text-xs text-neutral-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </main>
  );
}
