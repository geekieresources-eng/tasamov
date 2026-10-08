import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { VideoEmbed, ShareButtons, Lightbox } from "@/components/site";
import { eventQuery, formatDate } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/events/$slug")({
  loader: async ({ context, params }) => {
    const d = await context.queryClient.ensureQueryData(eventQuery(params.slug));
    if (!d) throw notFound();
    return { title: d.event.title, desc: d.event.description?.slice(0, 155) ?? "TASAMOV event", image: d.event.cover_url };
  },
  head: ({ loaderData }) =>
    loaderData ? pageHead(loaderData.title, loaderData.desc, loaderData.image) : { meta: [{ title: "Event not found — TASAMOV" }, { name: "robots", content: "noindex" }] },
  notFoundComponent: () => <div className="container-page py-32 text-center"><h1 className="text-4xl text-primary">Event not found</h1><Link to="/events" className="mt-4 inline-block underline">All events</Link></div>,
  errorComponent: () => <div className="container-page py-32 text-center">This event could not be loaded.</div>,
  component: EventDetail,
});

function EventDetail() {
  const { slug } = Route.useParams();
  const { data } = useSuspenseQuery(eventQuery(slug));
  const [lb, setLb] = useState<number | null>(null);
  if (!data) return null;
  const { event: e, photos, videos } = data;
  const rows = [
    ["Date", formatDate(e.event_date)],
    ["Time", [e.start_time, e.end_time].filter(Boolean).join(" – ")],
    ["Venue", e.venue],
    ["Location", e.location],
    ["Category", e.category],
    ["Contact", e.contact_person],
    ["Status", e.status],
  ].filter(([, v]) => v);
  return (
    <article>
      <header className="bg-primary-deep text-primary-foreground">
        <div className="container-page py-20">
          <Link to="/events" className="text-sm text-gold">← All events</Link>
          <h1 className="mt-4 max-w-3xl text-5xl md:text-6xl">{e.title}</h1>
        </div>
      </header>
      {e.cover_url && <img src={e.cover_url} alt={e.title} className="max-h-[70vh] w-full object-cover" />}
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1fr_20rem]">
        <div>
          <p className="prose-body">{e.description}</p>
          {e.video_url && <div className="mt-10"><VideoEmbed url={e.video_url} title={e.title} /></div>}
          {videos.map((v) => <div key={v.id} className="mt-8"><VideoEmbed url={v.video_url} title={v.title} /></div>)}
          {photos.length > 0 && (
            <>
              <h2 className="mt-14 text-3xl text-primary">Event Gallery</h2>
              <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
                {photos.map((p, i) => (
                  <button key={p.id} onClick={() => setLb(i)} className="aspect-square overflow-hidden" aria-label={`Open photo ${p.caption ?? i + 1}`}>
                    <img src={p.file_url} alt={p.alt_text || p.caption || ""} loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="mt-10"><ShareButtons title={e.title} /></div>
        </div>
        <aside className="h-fit border-t-4 border-gold bg-ivory p-6">
          <dl className="space-y-3">
            {rows.map(([k, v]) => <div key={k}><dt className="eyebrow">{k}</dt><dd className="capitalize">{v}</dd></div>)}
          </dl>
          {e.registration_url && e.status !== "completed" && (
            <Button asChild variant="gold" className="mt-6 w-full"><a href={e.registration_url} target="_blank" rel="noopener noreferrer">Register</a></Button>
          )}
        </aside>
      </div>
      {lb !== null && <Lightbox photos={photos} index={lb} onClose={() => setLb(null)} onIndex={setLb} />}
    </article>
  );
}
