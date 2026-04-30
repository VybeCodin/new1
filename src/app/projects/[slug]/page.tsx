import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { getProjectBySlug, projects } from "@/lib/content";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.name} Case Study`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <section className="section-shell pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-blue-700">
              Case Study
            </div>
            <h1 className="headline-xl text-5xl text-slate-950 sm:text-6xl">
              {project.name}
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-600">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                View live case study
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-medium text-slate-900 transition hover:border-slate-300 hover:bg-slate-50"
              >
                Start a similar project
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className={`absolute inset-0 rounded-[2rem] bg-gradient-to-br ${project.accent} opacity-90`} />
            <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute -bottom-10 -right-4 h-44 w-44 rounded-full bg-black/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/20 p-8 shadow-[0_36px_80px_-44px_rgba(15,23,42,0.45)]">
              <div className="rounded-[1.5rem] border border-white/20 bg-white/10 p-6 backdrop-blur-md">
                <p className="font-mono text-xs uppercase tracking-[0.26em] text-white/75">Project Snapshot</p>
                <h2 className="headline-lg mt-4 text-3xl text-white">{project.name}</h2>
                <p className="mt-4 text-base leading-7 text-white/85">{project.description}</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.25rem] border border-white/15 bg-black/15 p-4">
                    <div className="text-xs uppercase tracking-[0.22em] text-white/65">Published</div>
                    <div className="mt-2 text-sm font-medium text-white">{project.publishedAt}</div>
                  </div>
                  <div className="rounded-[1.25rem] border border-white/15 bg-black/15 p-4">
                    <div className="text-xs uppercase tracking-[0.22em] text-white/65">Focus</div>
                    <div className="mt-2 text-sm font-medium text-white">{project.tags.slice(0, 2).join(" / ")}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-12 sm:py-16">
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <div className="rounded-[1.75rem] border border-black/5 bg-white p-6">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-blue-700">Overview</p>
            <p className="mt-4 text-base leading-7 text-slate-600">
              This project is part of the current SoBytes portfolio. The redesign keeps the original project name,
              summary, tags, and live case-study destination while bringing the navigation fully inside this site.
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-black/5 bg-white p-6">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-blue-700">Capabilities Reflected</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {project.tags.map((tag) => (
                <div key={tag} className="rounded-[1.25rem] bg-slate-50 p-4">
                  <div className="text-sm font-medium text-slate-900">{tag}</div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Included on the live SoBytes case-study as a core technology, platform, or delivery area.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell pb-20 pt-4 sm:pb-28">
        <div className="rounded-[2rem] bg-slate-950 px-6 py-10 text-white sm:px-8 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-blue-300">Next Step</p>
            <h2 className="headline-lg mt-4 text-3xl">
              Need work in a similar category?
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              If this project reflects the kind of system you need, use the contact page and outline the problem, constraints, and outcome you are aiming for.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-white/15"
            >
              Back to all projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-medium text-slate-950 transition hover:bg-slate-100"
            >
              Contact SoBytes
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
