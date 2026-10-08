import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { PageHero, SectionHead, Empty, CoverImage } from "@/components/site";
import { Input } from "@/components/ui/input";
import { eventsQuery, formatDate, type Row } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import prayer from "@/assets/prayer.jpg";

export const Route = createFileRoute("/events/")({
  head: () => pageHead("Events", "Upcoming and past TASAMOV outreaches, prayer programmes and community events."),
  loader: ({ context }) => context.queryClient.ensureQueryData(eventsQuery),
  component: EventsPage,
});

function EventsPage() {
  const { data: events } = useSuspenseQuery(eventsQuery);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const cats = Array.from(new Set(events.map((e) => e.category).filter(Boolean))) as string[];
  const filtered = events.filter(
    (e) => (!cat || e.category === cat) && (!q || `${e.title} ${e.location} ${e.venue}`.toLowerCase().includes(q.toLowerCase())),
  );
  const upcoming = filtered.filter((e) => e.status !== "completed").reverse();
  const past = filtered.filter((e) => e.status === "completed");

  return (
    <>
      <PageHero eyebrow="Events" title="Gather. Serve. Remember." intro="Join an upcoming outreach, or revisit our archive of past events." image={prayer} />
      <section className="container-page py-16">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input placeholder="Search events…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search events" className="h-12 sm:max-w-sm" />
          <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Filter by category" className="h-12 border border-input bg-background px-3">
            <option value="">All categories</option>
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </section>
      <section className="container-page pb-16">
        <SectionHead eyebrow="Coming up" title="Upcoming Events" />
        {upcoming.length === 0 ? <Empty>No upcoming events at the moment.</Empty> : <EventGrid events={upcoming} />}
      </section>
      <section className="container-page pb-24">
        <SectionHead eyebrow="Archive" title="Past Events" />
        {past.length === 0 ? <Empty>Past events will be archived here.</Empty> : <EventGrid events={past} />}
      </section>
    </>
  );
}

function EventGrid({ events }: { events: Row<"events">[] }) {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {events.map((e) => (
        <Link key={e.id} to="/events/$slug" params={{ slug: e.slug }} className="group block bg-card shadow-soft">
          <div className="aspect-[16/10] overflow-hidden"><CoverImage src={e.cover_url} alt={e.title} fallback={prayer} className="transition-transform duration-700 group-hover:scale-105" /></div>
          <div className="p-6">
            <div className="flex items-center justify-between">
              <span className="eyebrow">{formatDate(e.event_date)}</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-hope">{e.status}</span>
            </div>
            <h3 className="mt-2 text-2xl text-primary">{e.title}</h3>
            <p className="mt-1 text-muted-foreground">{[e.venue, e.location].filter(Boolean).join(", ")}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
