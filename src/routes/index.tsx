import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronDown, MapPin, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHead, Empty, GetInvolvedBand, CoverImage } from "@/components/site";
import {
  statsQuery, programmesQuery, eventsQuery, storiesQuery, testimonialsQuery, photosQuery, videosQuery,
  SERVICE_AREAS, VISION, MISSION, formatDate, youtubeThumb,
} from "@/lib/content";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import education from "@/assets/education.jpg";
import prayer from "@/assets/prayer.jpg";

const TITLE = "TASAMOV — Restoring Lives Through Christ";
const DESC = "TASAMOV brings hope, dignity, spiritual restoration and practical support to widows, orphans and the less privileged.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
  }),
  loader: ({ context: { queryClient: q } }) =>
    Promise.all([
      q.ensureQueryData(statsQuery), q.ensureQueryData(programmesQuery(true)), q.ensureQueryData(eventsQuery),
      q.ensureQueryData(storiesQuery), q.ensureQueryData(testimonialsQuery), q.ensureQueryData(photosQuery), q.ensureQueryData(videosQuery),
    ]),
  component: Home,
});

function Home() {
  const { data: stats } = useSuspenseQuery(statsQuery);
  const { data: programmes } = useSuspenseQuery(programmesQuery(true));
  const { data: events } = useSuspenseQuery(eventsQuery);
  const { data: stories } = useSuspenseQuery(storiesQuery);
  const { data: testimonials } = useSuspenseQuery(testimonialsQuery);
  const { data: photos } = useSuspenseQuery(photosQuery);
  const { data: videos } = useSuspenseQuery(videosQuery);
  const upcoming = events.filter((e) => e.status !== "completed").slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden text-primary-foreground">
        <img src={hero} alt="TASAMOV volunteers sharing food parcels with community members" width={1920} height={1088} className="absolute inset-0 h-full w-full object-cover object-[30%_center]" />
        <div className="absolute inset-0 bg-hero-veil" />
        <div className="container-page relative pb-24 pt-32">
          <p className="eyebrow animate-rise">Tabitha Sisters and Men of Valour Evangelical Ministry</p>
          <h1 className="mt-5 max-w-4xl text-5xl animate-rise sm:text-6xl lg:text-7xl">
            Restoring Lives. Empowering People. <em className="text-gold">Transforming Communities</em> Through Christ.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/85 animate-rise md:text-xl">
            TASAMOV exists to demonstrate the love of Jesus Christ by bringing hope, dignity, spiritual restoration and practical support to people in need.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 animate-rise">
            <Button asChild variant="gold" size="lg"><Link to="/donate">Support Our Mission</Link></Button>
            <Button asChild variant="onDark" size="lg"><Link to="/impact">Explore Our Impact</Link></Button>
          </div>
        </div>
        <a href="#impact" aria-label="Scroll to content" className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-drift text-gold"><ChevronDown className="h-7 w-7" /></a>
      </section>

      {/* Stats */}
      <section id="impact" className="border-b border-border bg-card">
        <div className="container-page grid grid-cols-2 divide-border md:grid-cols-4 md:divide-x">
          {stats.map((s) => (
            <div key={s.id} className="px-4 py-10 text-center">
              <p className="font-display text-5xl font-bold text-primary">{s.value || "—"}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="container-page grid items-center gap-14 py-24 md:grid-cols-2 md:py-32">
        <div className="relative">
          <img src={about} alt="A widow supported by TASAMOV, smiling with quiet dignity" width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full object-cover shadow-soft" />
          <div className="absolute -bottom-6 -right-6 hidden h-40 w-40 border-2 border-gold md:block" aria-hidden />
        </div>
        <div>
          <SectionHead eyebrow="Who we are" title="Faith that serves. Love that lifts." />
          <p className="text-lg">
            TASAMOV is a Christian evangelical and humanitarian ministry committed to spreading the Gospel of Jesus Christ while demonstrating Christ's love through practical service to vulnerable and underserved people.
          </p>
          <p className="mt-4 text-muted-foreground">
            We walk alongside widows, widowers, orphans, fatherless and motherless children, vulnerable families, the less privileged and the downtrodden — not as objects of charity, but as people of worth and God-given purpose.
          </p>
          <Button asChild className="mt-8" size="lg"><Link to="/about">Learn More About TASAMOV</Link></Button>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-primary-deep text-primary-foreground">
        <div className="container-page grid gap-px py-24 md:grid-cols-2">
          {[["Our Vision", VISION], ["Our Mission", MISSION]].map(([t, b]) => (
            <div key={t} className="p-2 md:p-10">
              <p className="eyebrow">{t}</p>
              <p className="mt-5 font-display text-2xl leading-snug md:text-[1.7rem]">{b}</p>
            </div>
          ))}
          <p className="col-span-full mt-8 text-center font-display italic text-gold">James 1:27</p>
        </div>
      </section>

      {/* How we serve */}
      <section className="container-page py-24 md:py-32">
        <SectionHead eyebrow="What we do" title="How We Serve" />
        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_AREAS.map((s, i) => (
            <div key={s.title} className="bg-background p-8">
              <span className="font-display text-3xl text-gold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-2xl text-primary">{s.title}</h3>
              <p className="mt-3 text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Love in action */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="container-page">
          <SectionHead eyebrow="Featured outreach" title="Love in Action" />
          {programmes.length === 0 ? (
            <Empty>Featured outreach programmes will appear here once published by the TASAMOV team.</Empty>
          ) : (
            <div className="grid gap-8 md:grid-cols-3">
              {programmes.map((p) => (
                <article key={p.id} className="flex flex-col bg-card shadow-soft">
                  <div className="aspect-[4/3] overflow-hidden"><CoverImage src={p.cover_url} alt={p.title} fallback={education} /></div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="eyebrow">{p.category}</p>
                    <h3 className="mt-2 text-2xl text-primary">{p.title}</h3>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      {p.location && <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{p.location}</span>}
                      {p.programme_date && <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{formatDate(p.programme_date)}</span>}
                      {p.beneficiaries != null && <span className="flex items-center gap-1"><Users className="h-4 w-4" />{p.beneficiaries} beneficiaries</span>}
                    </div>
                    <p className="mt-3 flex-1 text-muted-foreground">{p.summary}</p>
                    <Link to="/impact" className="mt-5 font-semibold text-primary underline decoration-gold underline-offset-4">View Story</Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Impact stories */}
      <section className="container-page py-24 md:py-32">
        <SectionHead eyebrow="Impact stories" title="From a place of need to a place of dignity, purpose and impact." />
        {stories.length === 0 ? (
          <Empty>Stories of hope will be shared here, with the consent of those who tell them.</Empty>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            {stories.slice(0, 3).map((s) => (
              <Link key={s.id} to="/stories/$slug" params={{ slug: s.slug }} className="group relative block aspect-[3/4] overflow-hidden">
                <CoverImage src={s.cover_url} alt={s.title} fallback={prayer} className="transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-card-veil" />
                <div className="absolute bottom-0 p-6 text-primary-foreground">
                  <p className="eyebrow">{s.category}</p>
                  <h3 className="mt-2 text-2xl">{s.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Media highlights */}
      <section className="bg-ivory py-24">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHead eyebrow="Media centre" title="Photo & Video Highlights" />
            <Button asChild variant="outline" className="mb-12"><Link to="/media">Open Media Centre</Link></Button>
          </div>
          {photos.length + videos.length === 0 ? (
            <Empty>Photographs and videos from TASAMOV outreaches will appear here.</Empty>
          ) : (
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {[...videos.slice(0, 2).map((v) => ({ id: v.id, src: v.thumbnail_url || youtubeThumb(v.video_url), alt: v.title })),
                ...photos.slice(0, 6).map((p) => ({ id: p.id, src: p.file_url, alt: p.alt_text || p.caption || "TASAMOV photo" }))]
                .slice(0, 8)
                .map((m) => (
                  <Link key={m.id} to="/media" className="aspect-square overflow-hidden bg-muted">
                    {m.src && <img src={m.src} alt={m.alt} loading="lazy" className="h-full w-full object-cover" />}
                  </Link>
                ))}
            </div>
          )}
        </div>
      </section>

      {/* Upcoming events */}
      <section className="container-page py-24 md:py-32">
        <SectionHead eyebrow="Join us" title="Upcoming Events" />
        {upcoming.length === 0 ? (
          <Empty>No upcoming events have been announced yet. Please check back soon.</Empty>
        ) : (
          <ul className="divide-y divide-border border-y border-border">
            {upcoming.map((e) => (
              <li key={e.id}>
                <Link to="/events/$slug" params={{ slug: e.slug }} className="grid gap-2 py-6 hover:bg-ivory md:grid-cols-[12rem_1fr_auto] md:items-center md:px-4">
                  <span className="font-display text-xl text-gold">{formatDate(e.event_date)}</span>
                  <span>
                    <span className="block text-2xl font-display font-semibold text-primary">{e.title}</span>
                    <span className="text-muted-foreground">{[e.venue, e.location].filter(Boolean).join(", ")}</span>
                  </span>
                  <span className="text-sm font-semibold uppercase tracking-wider text-primary">Details →</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Testimonies */}
      {testimonials.length > 0 && (
        <section className="bg-gold-soft py-24">
          <div className="container-page">
            <SectionHead eyebrow="Testimonies" title="Voices of Hope" center />
            <div className="grid gap-8 md:grid-cols-3">
              {testimonials.slice(0, 3).map((t) => (
                <figure key={t.id} className="bg-card p-8 shadow-soft">
                  <blockquote className="font-display text-xl italic leading-relaxed">“{t.quote}”</blockquote>
                  <figcaption className="mt-5 text-sm font-semibold text-primary">{t.name}{t.role && <span className="font-normal text-muted-foreground"> — {t.role}</span>}</figcaption>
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
