import { SectionHeading } from "@/src/components/SectionHeading";
import Image from "next/image";

const skills = [
  { label: "Next.js", badge: "N", imageSrc: "/next-js-logo-vector-png_1020x.jpg" },
  { label: "React", badge: "R", imageSrc: "/React.png" },
  { label: "JavaScript", badge: "JS", imageSrc: "/JavaScript-logo.png" },
  { label: "Tailwind CSS", badge: "TW", imageSrc: "/tailwind.png" },
  { label: "WordPress", badge: "WP", imageSrc: "/wordpress.png" },
  { label: "Payload CMS", badge: "P", imageSrc: "/payload.png" },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-10">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading title="Skills" />

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {skills.map((s) => (
            <div
              key={s.label}
              className="flex items-center justify-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 shadow-sm"
            >
              <div className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-white">
                {s.imageSrc ? (
                  <Image
                    src={s.imageSrc}
                    alt={s.label}
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                ) : (
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 text-xs font-semibold text-zinc-700">
                    {s.badge}
                  </div>
                )}
              </div>
              <div className="text-sm font-medium text-zinc-900">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

