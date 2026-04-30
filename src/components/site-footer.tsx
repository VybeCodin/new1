import Link from "next/link";

import { services, siteContent } from "@/lib/content";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-black/5 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.3fr_0.7fr_0.7fr] lg:px-8">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sm font-semibold text-slate-950">
              SB
            </div>
            <div>
              <div className="font-semibold tracking-tight">{siteContent.companyName}</div>
              <div className="text-sm text-slate-400">{siteContent.title}</div>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-300">{siteContent.shortDescription}</p>
          <p className="text-sm text-slate-400">{siteContent.location}, UK</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-tight text-white">Services</h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            {services.slice(0, 4).map((service) => (
              <li key={service.title}>{service.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-tight text-white">Company</h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 text-sm text-slate-300">
            <a href={`mailto:${siteContent.email}`} className="transition hover:text-white">
              {siteContent.email}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-slate-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>SoBytes Limited · Registered in England &amp; Wales · Company No. {siteContent.companyNumber}</p>
          <p>Registered Office: {siteContent.address}</p>
        </div>
      </div>
    </footer>
  );
}
