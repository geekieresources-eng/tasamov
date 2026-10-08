import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { VideoEmbed, ShareButtons } from "@/components/site";
import { storyQuery, formatDate } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/stories/$slug")({
  loader: async ({ context, params }) => {
    const s = await context.queryClient.ensureQueryData(storyQuery(params.slug));
    if (!s) throw notFound();
    return { title: s.title, desc: s.summary ?? "A TASAMOV story of hope", image: s.cover_url };
  },
  head: ({ loaderData }) =>
    loaderData ? pageHead(loaderData.title, loaderData.desc, loaderData.image) : { meta: [{ title: "Story not found — TASAMOV" }, { name: "robots", content: "noindex" }] },
  notFoundComponent: () => <div className="container-page py-32 text-center"><h1 className="text-4xl text-primary">Story not found</h1><Link to="/stories" className="mt-4 inline-block underline">All stories</Link></div>,
  errorComponent: () => <div className="container-page py-32 text-center">This story could not be loaded.</div>,
  component: StoryDetail,
});

function StoryDetail() {
  const { slug } = Route.useParams();
  const { data: s } = useSuspenseQuery(storyQuery(slug));
  if (!s) return null;
  return (
    <article>
      <header className="container-page max-w-3xl py-20 text-center">
        <Link to="/stories" className="text-sm font-semibold text-gold">← Stories of Hope</Link>
        <p className="eyebrow mt-6">{s.category}</p>
        <h1 className="mt-3 text-5xl text-primary md:text-6xl">{s.title}</h1>
        <p className="mt-4 text-muted-foreground">{[s.person_name, s.location, formatDate(s.story_date)].filter(Boolean).join(" · ")}</p>
      </header>
      {s.cover_url && <img src={s.cover_url} alt={s.title} className="max-h-[75vh] w-full object-cover" />}
      <div className="container-page max-w-3xl py-16">
        <p className="prose-body">{s.body}</p>
        {s.before_text && s.after_text && (
          <div className="mt-12 grid gap-px bg-border md:grid-cols-2">
            <div className="bg-ivory p-6"><p className="eyebrow">Before</p><p className="mt-2">{s.before_text}</p></div>
            <div className="bg-gold-soft p-6"><p className="eyebrow">After</p><p className="mt-2">{s.after_text}</p></div>
          </div>
        )}
        {s.video_url && <div className="mt-12"><VideoEmbed url={s.video_url} title={s.title} /></div>}
        <div className="mt-12"><ShareButtons title={s.title} /></div>
      </div>
    </article>
  );
}
