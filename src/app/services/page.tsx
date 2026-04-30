import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import { processSteps, services, siteContent } from "@/lib/content";

export const metadata = {
  title: "Services",
  description:
    "AI integration, cloud systems, web development, mobile apps, streaming infrastructure, and brand identity services from SoBytes.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="section-shell pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="max-w-4xl space-y-6">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-blue-700">Services</p>
          <h1 className="headline-xl text-5xl text-slate-950 sm:text-6xl">
            Capability across AI, cloud, product, and media systems.
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-600">
            The current SoBytes site highlights a broad technical range. This redesign keeps the same core offer but organizes it into clearer service narratives that are easier for clients to scan and trust.
          </p>
        </div>
      </section>

      <section className="section-shell py-10 sm:py-16">
        <div className="grid gap-6">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="grid gap-6 rounded-[2rem] border border-black/5 bg-white p-7 shadow-[0_24px_60px_-42px_rgba(15,23,42,0.3)] lg:grid-cols-[0.3fr_0.7fr] lg:items-start"
            >
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.26em] text-blue-700">0{index + 1}</div>
                <h2 className="headline-md mt-4 text-2xl text-slate-950">{service.title}</h2>
              </div>
              <div>
                <p className="text-lg leading-8 text-slate-700">{service.summary}</p>
                <p className="mt-4 text-base leading-8 text-slate-600">{service.detail}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            eyebrow="How We Work"
            title="Structured delivery without needless ceremony."
            description="The goal is not to slow work down with process theatre. It is to create a clear route from problem definition to launch."
          />
          <div className="grid gap-5">
            {processSteps.map((step) => (
              <div key={step.title} className="rounded-[1.5rem] border border-black/5 bg-slate-50 p-6">
                <h3 className="headline-md text-lg text-slate-950">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell pb-20 pt-4 sm:pb-28">
        <div className="rounded-[2rem] bg-slate-950 px-6 py-10 text-white sm:px-8 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-blue-300">Technology Stack</p>
            <h2 className="headline-lg mt-4 text-3xl">Built around the tools already trusted on the live SoBytes site.</h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              {siteContent.technologies.join(", ")} and related technologies selected for reliability, speed, and maintainability.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-sm font-medium text-slate-950 transition hover:bg-slate-100"
            >
              Discuss your requirements
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
