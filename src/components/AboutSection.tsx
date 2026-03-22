export function AboutSection() {
  return (
    <section id="about" className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium tracking-[0.25em] text-zinc-500 uppercase">
                About
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
                About Me
              </h2>
              <p className="mt-4 text-base leading-7 text-zinc-600 sm:text-lg sm:leading-8">
                I&apos;m a Web Developer with almost 5
                years of experience creating clean, responsive, and
                user-friendly websites. I enjoy turning ideas and designs into
                functional digital experiences using tools like React, Next.js,
                Tailwind CSS, WordPress, Payload, and Figma.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Clean UI",
                  "Responsive",
                  "Detail-oriented",
                  "User-first",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-sm font-medium text-zinc-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid w-full max-w-sm grid-cols-2 gap-4">
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <div className="text-2xl font-semibold tracking-tight text-zinc-900">
                  5+
                </div>
                <div className="mt-1 text-sm text-zinc-600">Years experience</div>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <div className="text-2xl font-semibold tracking-tight text-zinc-900">
                  UI
                </div>
                <div className="mt-1 text-sm text-zinc-600">
                  Design + Development
                </div>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <div className="text-2xl font-semibold tracking-tight text-zinc-900">
                  Web
                </div>
                <div className="mt-1 text-sm text-zinc-600">Modern stack</div>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
                <div className="text-2xl font-semibold tracking-tight text-zinc-900">
                  UX
                </div>
                <div className="mt-1 text-sm text-zinc-600">
                  User-focused design
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

