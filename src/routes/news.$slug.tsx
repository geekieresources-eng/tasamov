import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { VideoEmbed, ShareButtons } from "@/components/site";
import { postQuery, formatDate } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/news/$slug")({
  loader: async ({ context, params }) => {
    const p = await context.queryClient.ensureQueryData(postQuery(params.slug));
    if (!p) throw notFound();
    return { title: p.title, desc: p.seo_description || p.excerpt || "TASAMOV news", image: p.cover_url };
  },
  head: ({ loaderData }) =>
    loaderData ? pageHead(loaderData.title, loaderData.desc, loaderData.image) : { meta: [{ title: "Article not found — TASAMOV" }, { name: "robots", content: "noindex" }] },
  notFoundComponent: () => <div className="container-page py-32 text-center"><h1 className="text-4xl text-primary">Article not found</h1><Link to="/news" className="mt-4 inline-block underline">All news</Link></div>,
  errorComponent: () => <div className="container-page py-32 text-center">This article could not be loaded.</div>,
  component: PostDetail,
});

function PostDetail() {
  const { slug } = Route.useParams();
  const { data: p } = useSuspenseQuery(postQuery(slug));
  if (!p) return null;
  return (
    <article>
      <header className="container-page max-w-3xl py-20">
        <Link to="/news" className="text-sm font-semibold text-gold">← News</Link>
        <p className="eyebrow mt-6">{p.category}</p>
        <h1 className="mt-3 text-5xl text-primary">{p.title}</h1>
        <p className="mt-4 text-muted-foreground">{[p.author, formatDate(p.published_at)].filter(Boolean).join(" · ")}</p>
      </header>
      {p.cover_url && <img src={p.cover_url} alt={p.title} className="max-h-[70vh] w-full object-cover" />}
      <div className="container-page max-w-3xl py-16">
        <p className="prose-body">{p.body}</p>
        {p.video_url && <div className="mt-12"><VideoEmbed url={p.video_url} title={p.title} /></div>}
        <div className="mt-12"><ShareButtons title={p.title} /></div>
      </div>
    </article>
  );
}
