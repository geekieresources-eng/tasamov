import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { PageHero, Empty, CoverImage } from "@/components/site";
import { postsQuery, formatDate } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import education from "@/assets/education.jpg";

export const Route = createFileRoute("/news/")({
  head: () => pageHead("News & Updates", "News, announcements and reports from TASAMOV's evangelical and humanitarian work."),
  loader: ({ context }) => context.queryClient.ensureQueryData(postsQuery),
  component: NewsPage,
});

const CATS = ["News", "Outreach", "Announcements", "Testimonies", "Community Impact", "Evangelism", "Humanitarian Work", "Events"];

function NewsPage() {
  const { data } = useSuspenseQuery(postsQuery);
  const [cat, setCat] = useState("");
  const list = cat ? data.filter((p) => p.category === cat) : data;
  return (
    <>
      <PageHero eyebrow="News" title="News & Updates" image={education} />
      <section className="container-page py-16">
        <div className="mb-10 flex flex-wrap gap-2">
          {["", ...CATS].map((c) => (
            <button key={c || "all"} onClick={() => setCat(c)} className={`border px-4 py-2 ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{c || "All"}</button>
          ))}
        </div>
        {list.length === 0 ? <Empty>Articles will be published here.</Empty> : (
          <div className="grid gap-10 md:grid-cols-3">
            {list.map((p) => (
              <Link key={p.id} to="/news/$slug" params={{ slug: p.slug }} className="group block">
                <div className="aspect-[16/10] overflow-hidden"><CoverImage src={p.cover_url} alt={p.title} fallback={education} /></div>
                <p className="eyebrow mt-4">{[p.category, formatDate(p.published_at)].filter(Boolean).join(" · ")}</p>
                <h2 className="mt-1 text-2xl text-primary group-hover:underline">{p.title}</h2>
                <p className="mt-2 text-muted-foreground">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
