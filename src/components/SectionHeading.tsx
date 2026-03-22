type Props = {
  title: string;
  subtitle?: string;
};

export function SectionHeading({ title, subtitle }: Props) {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2 text-sm leading-6 text-zinc-600 sm:text-base">
          {subtitle}
        </p>
      ) : null}
      <div className="mx-auto mt-4 h-px w-36 bg-zinc-200" />
    </div>
  );
}

