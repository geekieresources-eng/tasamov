import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { MapPin } from "lucide-react";
import { PageHero, SectionHead, Empty, GetInvolvedBand, VideoEmbed, CoverImage } from "@/components/site";
import { statsQuery, storiesQuery, testimonialsQuery, programmesQuery } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import hero from "@/assets/hero.jpg";
import prayer from "@/assets/prayer.jpg";

export const Route = createFileRoute("/impact")({
  head: () => pageHead("Our Impact", "From a place of need to a place of dignity, purpose and impact — see how TASAMOV is changing lives."),
  loader: ({ context: { queryClient: q } }) =>
    Promise.all([q.ensureQueryData(statsQuery), q.ensureQueryData(storiesQuery), q.ensureQueryData(testimonialsQuery), q.ensureQueryData(programmesQuery(false))]),
  component: ImpactPage,
});

function ImpactPage() {
  const { data: stats } = useSuspenseQuery(statsQuery);
  const { data: stories } = useSuspenseQuery(storiesQuery);
  const { data: testimonials } = useSuspenseQuery(testimonialsQuery);
  const { data: programmes } = useSuspenseQuery(programmesQuery(false));
  const locations = Array.from(new Set(programmes.map((p) => p.location).filter(Boolean))) as string[];
  const beforeAfter = stories.filter((s) => s.before_text && s.after_text);

  return (
    <>
      <PageHero eyebrow="Our impact" title="From a place of need to a place of dignity, purpose and impact." image={hero} />
      <section className="border-b border-border bg-card">
        <div className="container-page grid grid-cols-2 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.id} className="px-4 py-12 text-center">
              <p className="font-display text-5xl font-bold text-primary">{s.value || "—"}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-24">
        <SectionHead eyebrow="Community reach" title="Where We Serve" />
        {locations.length === 0 ? <Empty>Community locations will appear as outreach programmes are published.</Empty> : (
          <ul className="flex flex-wrap gap-3">
            {locations.map((l) => <li key={l} className="flex items-center gap-2 border border-gold px-4 py-2"><MapPin className="h-4 w-4 text-gold" />{l}</li>)}
          </ul>
        )}
      </section>

      {beforeAfter.length > 0 && (
        <section className="bg-ivory py-24">
          <div className="container-page">
            <SectionHead eyebrow="Transformation" title="Before & After" />
            <div className="space-y-8">
              {beforeAfter.map((s) => (
                <article key={s.id} className="grid gap-px bg-border md:grid-cols-[1fr_1fr_auto]">
                  <div className="bg-card p-8"><p className="eyebrow">Before</p><p className="mt-3">{s.before_text}</p></div>
                  <div className="bg-card p-8"><p className="eyebrow">After</p><p className="mt-3">{s.after_text}</p></div>
                  <Link to="/stories/$slug" params={{ slug: s.slug }} className="flex items-center bg-primary px-8 font-semibold text-primary-foreground">{s.title} →</Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-page py-24">
        <SectionHead eyebrow="Beneficiary stories" title="Stories of Hope" />
        {stories.length === 0 ? <Empty>Beneficiary stories will be published here with consent.</Empty> : (
          <div className="grid gap-8 md:grid-cols-3">
            {stories.slice(0, 6).map((s) => (
              <Link key={s.id} to="/stories/$slug" params={{ slug: s.slug }} className="group block">
                <div className="aspect-[4/3] overflow-hidden"><CoverImage src={s.cover_url} alt={s.title} fallback={prayer} className="transition-transform duration-700 group-hover:scale-105" /></div>
                <p className="eyebrow mt-4">{s.category}</p>
                <h3 className="mt-1 text-2xl text-primary">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.summary}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {testimonials.length > 0 && (
        <section className="bg-gold-soft py-24">
          <div className="container-page">
            <SectionHead eyebrow="Testimonies" title="In Their Own Words" />
            <div className="grid gap-8 md:grid-cols-2">
              {testimonials.map((t) => (
                <figure key={t.id} className="bg-card p-8 shadow-soft">
                  {t.video_url && <div className="mb-6"><VideoEmbed url={t.video_url} title={`Testimony from ${t.name}`} /></div>}
                  <blockquote className="font-display text-xl italic">“{t.quote}”</blockquote>
                  <figcaption className="mt-4 font-semibold text-primary">{t.name}{t.role && <span className="font-normal text-muted-foreground"> — {t.role}</span>}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}
      <GetInvolvedBand />
    </>
  );
}
