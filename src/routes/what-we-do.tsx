import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHero, SectionHead, Empty, GetInvolvedBand, CoverImage } from "@/components/site";
import { SERVICE_AREAS, programmesQuery, formatDate } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import education from "@/assets/education.jpg";

export const Route = createFileRoute("/what-we-do")({
  head: () => pageHead("What We Do", "Evangelism, prayer, widow and orphan support, humanitarian relief, education and community outreach."),
  loader: ({ context }) => context.queryClient.ensureQueryData(programmesQuery(false)),
  component: WhatWeDo,
});

function WhatWeDo() {
  const { data: programmes } = useSuspenseQuery(programmesQuery(false));
  return (
    <>
      <PageHero eyebrow="What we do" title="How We Serve" intro="Spiritual and practical support, offered with dignity." image={education} />
      <section className="container-page py-24">
        <div className="grid gap-px bg-border md:grid-cols-2">
          {SERVICE_AREAS.map((s, i) => (
            <div key={s.title} className="flex gap-6 bg-background p-8">
              <span className="font-display text-4xl text-gold">{String(i + 1).padStart(2, "0")}</span>
              <div><h2 className="text-2xl text-primary">{s.title}</h2><p className="mt-2 text-muted-foreground">{s.text}</p></div>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-ivory py-24">
        <div className="container-page">
          <SectionHead eyebrow="Programmes" title="Our Programmes" />
          {programmes.length === 0 ? <Empty>Programmes will be listed here as they are published.</Empty> : (
            <div className="grid gap-8 md:grid-cols-3">
              {programmes.map((p) => (
                <article key={p.id} className="bg-card shadow-soft">
                  <div className="aspect-[4/3] overflow-hidden"><CoverImage src={p.cover_url} alt={p.title} fallback={education} /></div>
                  <div className="p-6">
                    <p className="eyebrow">{p.category}</p>
                    <h3 className="mt-2 text-2xl text-primary">{p.title}</h3>
                    <p className="text-sm text-muted-foreground">{[p.location, formatDate(p.programme_date)].filter(Boolean).join(" · ")}</p>
                    <p className="prose-body mt-3 text-base text-muted-foreground">{p.body || p.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <GetInvolvedBand />
    </>
  );
}
