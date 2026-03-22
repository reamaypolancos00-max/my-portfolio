import Image from "next/image";

export function Hero() {
  return (
    <main
      id="home"
      className="mx-auto flex max-w-5xl flex-col gap-14 px-6 py-12 lg:flex-row lg:items-center"
    >
      <section className="flex-1 space-y-6">
        <p className="text-sm font-medium tracking-[0.25em] text-zinc-500 uppercase">
          Home
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
          Hi, I&apos;m Rea.
        </h1>
        <p className="max-w-xl text-lg leading-8 text-zinc-600">
          I build clean and modern web applications using Next.js, React, and
          WordPress — focused on responsive design and user-friendly
          experiences.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-800"
          >
            View My Projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
          >
            Contact Me
          </a>
        </div>
      </section>

      <section className="flex-1">
        <div className="relative mx-auto h-80 max-w-xs overflow-hidden rounded-3xl bg-zinc-100 sm:h-96 sm:max-w-sm">
          <Image
            src="/me.png"
            alt="Portrait of Rea"
            fill
            className="object-cover object-top"
            priority
          />
        </div>
      </section>
    </main>
  );
}
