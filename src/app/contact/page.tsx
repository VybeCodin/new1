import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { contactDetails, siteContent } from "@/lib/content";

export const metadata = {
  title: "Contact",
  description: "Contact SoBytes to discuss AI automation, cloud systems, streaming platforms, and modern web products.",
};

export default function ContactPage() {
  return (
    <>
      <section className="section-shell pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="space-y-8">
            <SectionHeading
              eyebrow="Get In Touch"
              title="Let's build something focused, modern, and genuinely useful."
              description="Ready to transform your workflow with AI? Tell us about your project, your constraints, and the outcome you need. We would love to hear from you."
            />
            <div className="grid gap-4">
              {contactDetails.map((detail) => (
                <a
                  key={detail.label}
                  href={detail.href}
                  target={detail.href.startsWith("http") ? "_blank" : undefined}
                  rel={detail.href.startsWith("http") ? "noreferrer" : undefined}
                  className="rounded-[1.5rem] border border-black/5 bg-white p-5 transition hover:border-slate-300"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.26em] text-blue-700">{detail.label}</p>
                  <p className="mt-3 text-lg font-semibold tracking-tight text-slate-950">{detail.value}</p>
                </a>
              ))}
            </div>
            <div className="rounded-[1.5rem] border border-blue-100 bg-blue-50 p-5 text-sm leading-7 text-slate-700">
              Email deliveries are powered through the serverless contact route. Configure the environment values in `.env.example` before production deployment if you want the form to send directly to {siteContent.email}.
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
