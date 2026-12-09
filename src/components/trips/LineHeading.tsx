export function LineHeading({
  title,
  subtitle,
  as = "h2",
}: {
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
}) {
  const Tag = as;
  return (
    <div className="text-center">
      <div className="mx-auto flex max-w-4xl items-center justify-center gap-4 sm:gap-7">
        <span className="h-[2px] max-w-[110px] flex-1 bg-gradient-to-r from-transparent via-brand-purple/45 to-brand-purple/80" />
        <Tag className="text-balance text-2xl font-extrabold uppercase tracking-[0.06em] text-brand-purple-dark sm:text-3xl lg:text-[2.1rem]">
          {title}
        </Tag>
        <span className="h-[2px] max-w-[110px] flex-1 bg-gradient-to-l from-transparent via-brand-purple/45 to-brand-purple/80" />
      </div>
      {subtitle && <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">{subtitle}</p>}
    </div>
  );
}
