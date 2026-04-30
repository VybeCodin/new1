import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import { siteContent } from "@/lib/content";

export const metadata = {
  title: "About",
  description:
    "Learn about SoBytes, a creative technology studio based in Cardiff delivering AI systems, cloud solutions, and modern digital products.",
};

export default function AboutPage() {
  return (
    <>
      <section className="section-shell pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading
            eyebrow="About Us"
            title="Creative technology studio, built around practical execution."
            description={siteContent.about}
          />
          <div className="rounded-[2rem] border border-black/5 bg-white p-8 shadow-[0_24px_60px_-42px_rgba(15,23,42,0.3)]">
            <p className="text-lg leading-8 text-slate-700">{siteContent.mission}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {siteContent.stats.map((stat) => (
                <div key={stat.label} className="rounded-[1.5rem] bg-slate-50 p-5">
                  <div className="text-3xl font-semibold tracking-tight text-slate-950">{stat.value}</div>
                  <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-blue-700">Principles</p>
            <h2 className="headline-lg text-3xl text-slate-950 sm:text-4xl">
              The way we approach delivery matters as much as the stack.
            </h2>
            <p className="text-base leading-7 text-slate-600">
              The current SoBytes site already emphasizes innovation, quality, and partnership. This page keeps that substance while presenting it in a more mature structure.
            </p>
          </div>
          <div className="grid gap-5">
            {siteContent.principles.map((principle) => (
              <article key={principle.title} className="rounded-[1.75rem] border border-black/5 bg-white p-6">
                <h3 className="headline-md text-xl text-slate-950">{principle.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{principle.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell pb-20 pt-4 sm:pb-28">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[1.75rem] border border-black/5 bg-slate-950 p-7 text-white">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-blue-300">Founded</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{siteContent.founded}</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">Helping businesses harness modern technology since 2014.</p>
          </div>
          <div className="rounded-[1.75rem] border border-black/5 bg-white p-7">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-blue-700">Location</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">{siteContent.location}</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Proudly serving clients across Wales and beyond from our base in the Welsh capital.
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-black/5 bg-white p-7">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-blue-700">Company</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">SoBytes Limited</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Registered in England &amp; Wales. Company No. {siteContent.companyNumber}. Registered office: {siteContent.address}
            </p>
          </div>
        </div>

        <div className="mt-10">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Talk with the team
          </Link>
        </div>
      </section>
    </>
  );
}
