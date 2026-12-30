type PageHeroProps = { eyebrow: string; title: string; accent: string; description: string };

export default function PageHero({ eyebrow, title, accent, description }: PageHeroProps) {
  return (
    <section className="section-tint border-b border-border">
      <div className="rise shell py-8 sm:py-11">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-1 text-[1.75rem] font-bold leading-tight tracking-tight sm:text-4xl">{title} <span className="text-primary">{accent}</span></h1>
        <p className="lede mt-2 max-w-xl">{description}</p>
      </div>
    </section>
  );
}
