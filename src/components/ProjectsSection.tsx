import Image from "next/image";
import { SectionHeading } from "@/src/components/SectionHeading";

const projects = [
  {
    title: "AVTELCOM LLC",
    tech: "WordPress",
    description:
      "Category-driven e-commerce catalog for pro audio/video, lighting, studio, and telecom products.",
    logoSrc: "/wordpress.png",
    href: "https://avtelcom.com/",
  },
  {
    title: "Beatmaster Mobile",
    tech: "WordPress",
    description: "DJ services, lighting, and sound system rentals website.",
    logoSrc: "/wordpress.png",
    href: "https://www.beatmastermobile.com/",
  },
  {
    title: "FotoKraftWerks",
    tech: "WordPress",
    description: "Photo booth, photography, and videography services website.",
    logoSrc: "/wordpress.png",
    href: "https://www.fotokraftwerks.com/",
  },
  {
    title: "BFJ Australia",
    tech: "Payload",
    description:
      "Digital agency site featuring website & CRM development, digital marketing, ecommerce, and performance marketing.",
    logoSrc: "/payload.png",
    href: "https://bfj.digital/",
  },
  {
    title: "Merchant Cash Advance CRM",
    tech: "Next.js",
    description: "A modern web app experience for a CRM platform.",
    logoSrc: "/next-js-logo-vector-png_1020x.jpg",
    href: "https://www.aimyadvance.com/",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-zinc-200 bg-white py-10">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading title="Projects" />

        <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
            >
              <div className="flex items-center justify-between gap-4 border-b border-zinc-200 bg-zinc-50 p-5">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-zinc-200">
                    <Image
                      src={p.logoSrc}
                      alt={p.tech}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-900">
                      {p.title}
                    </h3>
                    <div className="mt-1 inline-flex rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-xs font-medium text-zinc-700">
                      {p.tech}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-4 p-5">
                <p className="line-clamp-3 text-sm leading-6 text-zinc-600">
                  {p.description}
                </p>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
                >
                  Visit Website
                </a>
              </div>
            </article>
          ))}

          <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/80 shadow-sm">
            <div className="flex items-center justify-between gap-4 border-b border-zinc-200 bg-zinc-50 p-5">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-medium text-zinc-400 shadow-sm ring-1 ring-zinc-200"
                  aria-hidden
                >
                  +
                </div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-900">
                    Your project next?
                  </h3>
                  <div className="mt-1 inline-flex rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-xs font-medium text-zinc-700">
                    Available
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-4 p-5">
              <p className="text-sm leading-6 text-zinc-600">
                I take on select client work — sites, apps, and CMS builds.
                Tell me what you need and we can scope it together.
              </p>
              <a
                href="#contact"
                className="mt-auto inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
              >
                Get in touch
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

