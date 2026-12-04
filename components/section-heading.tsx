export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string
  title: string
  description?: string
  id?: string
}) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 id={id} className="text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
        {title}
      </h2>
      {description && <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  )
}
