import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/lib/content";

export const metadata = {
  title: "Projects",
  description:
    "Explore SoBytes projects across AI systems, media platforms, mobile applications, developer tools, branding, and software delivery.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="section-shell pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="max-w-4xl space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-blue-700">Our Work</p>
          <h1 className="headline-xl text-5xl text-slate-950 sm:text-6xl">
            Projects we&apos;re proud of.
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-600">
            From AI-powered platforms to video streaming systems, explore the portfolio currently featured on the live SoBytes site, brought into the redesign as a dedicated work section.
          </p>
        </div>
      </section>

      <section className="section-shell py-8 sm:py-12">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-[0_24px_60px_-42px_rgba(15,23,42,0.32)] transition hover:-translate-y-1 hover:shadow-[0_36px_80px_-44px_rgba(15,23,42,0.4)]"
            >
              <div className="relative h-52 overflow-hidden bg-slate-950">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-90`} />
                <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-3xl transition group-hover:scale-110" />
                <div className="absolute -bottom-12 -right-6 h-44 w-44 rounded-full bg-black/20 blur-3xl transition group-hover:scale-110" />
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <div className="rounded-2xl border border-white/20 bg-white/10 px-6 py-3 backdrop-blur-md">
                    <h2 className="headline-md text-center text-2xl text-white transition group-hover:scale-[1.02]">
                      {project.name}
                    </h2>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-base leading-7 text-slate-600">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 inline-flex items-center text-sm font-medium text-blue-700">
                  Read case study
                  <span className="ml-2 transition group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <SectionHeading
            eyebrow="Portfolio"
            title="A mix of client delivery, media systems, and product-led builds."
            description="The current SoBytes projects span mobile apps, AI tools, streaming infrastructure, design work, and platform engineering. That range is now visible in the redesigned site instead of being compressed into a few homepage summaries."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[1.75rem] border border-black/5 bg-white p-6">
              <div className="text-3xl font-semibold tracking-tight text-slate-950">{projects.length}</div>
              <p className="mt-2 text-sm leading-7 text-slate-600">Live portfolio entries pulled from the existing SoBytes projects page.</p>
            </div>
            <div className="rounded-[1.75rem] border border-black/5 bg-white p-6">
              <div className="text-3xl font-semibold tracking-tight text-slate-950">Multi-domain</div>
              <p className="mt-2 text-sm leading-7 text-slate-600">AI, developer tools, video, audio, branding, mobile, and streaming systems.</p>
            </div>
            <div className="rounded-[1.75rem] border border-black/5 bg-slate-950 p-6 text-white sm:col-span-2">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-blue-300">Note</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Each project now has a local route inside the redesign, with the original live SoBytes case-study URL preserved on the detail page.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
