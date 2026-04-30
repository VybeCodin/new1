import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import { processSteps, projects, services, siteContent } from "@/lib/content";
import heroBackground from "../../images/pexels_30767251.jpeg";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-slate-950">
        <Image
          src={heroBackground}
          alt=""
          fill
          priority
          className="object-cover object-center opacity-45"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(15,23,42,0.18),transparent_28rem),linear-gradient(90deg,rgba(2,6,23,0.94)_0%,rgba(2,6,23,0.7)_46%,rgba(2,6,23,0.86)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,182,212,0.14),transparent_24%,rgba(2,6,23,0.18)_64%,rgba(2,6,23,0.7)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />

        <div className="section-shell relative py-16 sm:py-20 lg:py-24">
          <div className="grid min-h-[72vh] gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.22em] text-cyan-200">
              {siteContent.heroEyebrow}
            </div>
            <div className="space-y-6">
              <h1 className="headline-xl text-5xl text-white sm:text-6xl lg:text-[5.4rem]">
                {siteContent.heroTitle}
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-200 sm:text-xl">{siteContent.heroCopy}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-medium text-slate-950 transition hover:bg-slate-100"
              >
                Start a project
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/8 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-white/12"
              >
                View projects
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-sm text-slate-300">
              <span className="font-medium text-white">Trusted technologies</span>
              {siteContent.technologies.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 bg-white/8 px-3 py-1.5 text-white/90">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-x-8 top-6 h-32 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/8 p-6 backdrop-blur-xl shadow-[0_36px_80px_-44px_rgba(15,23,42,0.45)] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-300">Studio snapshot</p>
                  <h2 className="headline-md mt-2 text-2xl text-white">Focused on outcomes</h2>
                </div>
                <div className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200">
                  Available for new work
                </div>
              </div>

              <div className="mt-6 grid gap-4">
                <div className="rounded-[1.5rem] bg-slate-950/75 p-6 text-white ring-1 ring-white/10">
                  <div className="flex items-center justify-between text-sm text-slate-300">
                    <span>Core focus</span>
                    <span>2026</span>
                  </div>
                  <p className="headline-md mt-4 text-2xl text-white">
                    AI systems, cloud delivery, and high-performance digital products.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {siteContent.stats.map((stat) => (
                    <div key={stat.label} className="rounded-[1.5rem] border border-white/10 bg-white/6 p-5">
                      <div className="text-3xl font-semibold tracking-tight text-white">{stat.value}</div>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{stat.label}</p>
                    </div>
                  ))}
                  <div className="rounded-[1.5rem] border border-cyan-400/15 bg-cyan-400/8 p-5">
                    <div className="font-mono text-xs uppercase tracking-[0.26em] text-cyan-200">Location</div>
                    <p className="mt-3 text-lg font-semibold tracking-tight text-white">{siteContent.location}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      Proudly serving clients across Wales and beyond from the Welsh capital.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      <section className="section-shell py-16 sm:py-24">
        <SectionHeading
          eyebrow="What We Do"
          title="Services that drive real operating leverage."
          description="From intelligent automation to cloud architecture and product delivery, SoBytes builds systems that reduce friction and create measurable momentum."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-[1.75rem] border border-black/5 bg-white p-7 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.35)] transition hover:-translate-y-1"
            >
              <h3 className="headline-md text-xl text-slate-950">{service.title}</h3>
              <p className="mt-4 text-base leading-7 text-slate-600">{service.summary}</p>
              <p className="mt-4 text-sm leading-7 text-slate-500">{service.detail}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell py-16 sm:py-24">
        <div className="overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-12 text-white shadow-[0_40px_80px_-45px_rgba(15,23,42,0.7)] sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.22em] text-blue-300">Selected Work</p>
              <h2 className="headline-lg mt-4 max-w-xl text-3xl sm:text-4xl">Selected work across media, software, and AI.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">
                A selection of work that reflects the same areas highlighted on the existing SoBytes site, redesigned here with more structure and stronger presentation.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-flex items-center rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/15"
              >
                Talk through your project
              </Link>
            </div>

            <div className="grid gap-5">
              {projects.slice(0, 3).map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 transition hover:border-white/20 hover:bg-white/8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="headline-md text-xl">{project.name}</h3>
                      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">{project.description}</p>
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-slate-300">
                      Live work
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-white/10 px-3 py-1.5 text-xs text-slate-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-8">
            <Link
              href="/projects"
              className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/15"
            >
              View all projects
            </Link>
          </div>
        </div>
      </section>

      <section className="section-shell py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="About"
              title="A creative technology studio in the heart of South Wales."
              description={siteContent.about}
            />
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">{siteContent.mission}</p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-900 transition hover:border-slate-300 hover:bg-slate-50"
            >
              Learn more about SoBytes
            </Link>
          </div>

          <div className="grid gap-5">
            {processSteps.map((step, index) => (
              <article key={step.title} className="rounded-[1.75rem] border border-black/5 bg-white p-6">
                <div className="font-mono text-xs uppercase tracking-[0.26em] text-blue-700">0{index + 1}</div>
                <h3 className="headline-md mt-4 text-xl text-slate-950">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell pb-20 pt-10 sm:pb-28">
        <div className="rounded-[2rem] border border-black/5 bg-[linear-gradient(135deg,#eff6ff,#ffffff_38%,#f8fafc)] px-6 py-10 sm:px-8 sm:py-12 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-blue-700">Get In Touch</p>
            <h2 className="headline-lg mt-4 text-3xl text-slate-950 sm:text-4xl">
              Ready to transform your workflow with AI?
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              Tell us what you are building and where the current friction is. We will help define a practical route forward.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Start the conversation
            </Link>
            <a
              href={`mailto:${siteContent.email}`}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-medium text-slate-900 transition hover:border-slate-300 hover:bg-slate-50"
            >
              Email {siteContent.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
