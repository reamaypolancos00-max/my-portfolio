import { SectionHeading } from "@/src/components/SectionHeading";

export function ContactSection() {
  return (
    <section id="contact" className="py-10">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading title="Contact" subtitle="Let’s connect." />

        <div className="mx-auto mt-7 max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm sm:p-7">
          <p className="text-sm text-zinc-600">
            Feel free to reach out for opportunities or collaborations.
          </p>

          <div className="mt-4">
            <a
              className="text-base font-semibold text-zinc-900 underline underline-offset-4 hover:text-zinc-700"
              href="mailto:reamaypolancos00@gmail.com"
            >
              reamaypolancos00@gmail.com
            </a>
          </div>

          <div className="mt-5">
            <a
              href="/Rea_May_Polancos_Resume.pdf"
              download
              className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

