import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { PageHero, SectionHead, Empty, Lightbox, VideoEmbed } from "@/components/site";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { albumsQuery, photosQuery, videosQuery, formatDate } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/media")({
  head: () => pageHead("Media Centre", "TASAMOV photo albums and videos from outreaches, evangelism and community programmes."),
  loader: ({ context: { queryClient: q } }) => Promise.all([q.ensureQueryData(albumsQuery), q.ensureQueryData(photosQuery), q.ensureQueryData(videosQuery)]),
  component: MediaPage,
});

const PAGE = 24;

function MediaPage() {
  const { data: albums } = useSuspenseQuery(albumsQuery);
  const { data: photos } = useSuspenseQuery(photosQuery);
  const { data: videos } = useSuspenseQuery(videosQuery);
  const [album, setAlbum] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [lb, setLb] = useState<number | null>(null);
  const [vq, setVq] = useState("");
  const [vcat, setVcat] = useState("");
  const [active, setActive] = useState<string | null>(null);

  const list = album ? photos.filter((p) => p.album_id === album) : photos;
  const visible = list.slice(0, shown);
  const vcats = Array.from(new Set(videos.map((v) => v.category).filter(Boolean))) as string[];
  const vlist = videos.filter((v) => (!vcat || v.category === vcat) && (!vq || v.title.toLowerCase().includes(vq.toLowerCase())));

  return (
    <>
      <PageHero eyebrow="TASAMOV Media Centre" title="Photographs & Videos" intro="A growing archive of our outreaches, events and testimonies." image={hero} />
      <section className="container-page py-16">
        <Tabs defaultValue="photos">
          <TabsList className="mb-10">
            <TabsTrigger value="photos">Photo Gallery</TabsTrigger>
            <TabsTrigger value="videos">Video Gallery</TabsTrigger>
          </TabsList>
          <TabsContent value="photos">
            {albums.length > 0 && (
              <div className="mb-8 flex flex-wrap gap-2">
                <button onClick={() => setAlbum("")} className={`border px-4 py-2 ${!album ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>All photos</button>
                {albums.map((a) => (
                  <button key={a.id} onClick={() => { setAlbum(a.id); setShown(PAGE); }} className={`border px-4 py-2 ${album === a.id ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{a.title}</button>
                ))}
              </div>
            )}
            {visible.length === 0 ? <Empty>Photographs will appear here once uploaded by the TASAMOV team.</Empty> : (
              <div className="columns-2 gap-3 md:columns-3 lg:columns-4">
                {visible.map((p, i) => (
                  <button key={p.id} onClick={() => setLb(i)} className="mb-3 block w-full break-inside-avoid" aria-label={`View ${p.caption || "photo"}`}>
                    <img src={p.file_url} alt={p.alt_text || p.caption || ""} loading="lazy" className="w-full" />
                  </button>
                ))}
              </div>
            )}
            {shown < list.length && (
              <div className="mt-10 text-center"><button onClick={() => setShown((s) => s + PAGE)} className="border border-primary px-6 py-3 font-semibold text-primary">Load more</button></div>
            )}
          </TabsContent>
          <TabsContent value="videos">
            <div className="mb-8 flex flex-col gap-3 sm:flex-row">
              <Input placeholder="Search videos…" value={vq} onChange={(e) => setVq(e.target.value)} aria-label="Search videos" className="h-12 sm:max-w-sm" />
              <select value={vcat} onChange={(e) => setVcat(e.target.value)} aria-label="Filter videos" className="h-12 border border-input bg-background px-3">
                <option value="">All categories</option>
                {vcats.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            {vlist.length === 0 ? <Empty>Videos will appear here once added.</Empty> : (
              <>
                <SectionHead eyebrow="Latest" title="Latest Videos" />
                <div className="grid gap-10 md:grid-cols-2">
                  {vlist.map((v) => (
                    <article key={v.id}>
                      {active === v.id || !v.thumbnail_url ? <VideoEmbed url={v.video_url} title={v.title} /> : (
                        <button onClick={() => setActive(v.id)} className="block aspect-video w-full overflow-hidden" aria-label={`Play ${v.title}`}>
                          <img src={v.thumbnail_url} alt="" loading="lazy" className="h-full w-full object-cover" />
                        </button>
                      )}
                      <p className="eyebrow mt-4">{[v.category, formatDate(v.video_date)].filter(Boolean).join(" · ")}</p>
                      <h3 className="mt-1 text-2xl text-primary">{v.title}</h3>
                      {v.description && <p className="mt-2 text-muted-foreground">{v.description}</p>}
                    </article>
                  ))}
                </div>
              </>
            )}
          </TabsContent>
        </Tabs>
      </section>
      {lb !== null && <Lightbox photos={visible} index={lb} onClose={() => setLb(null)} onIndex={setLb} />}
    </>
  );
}
