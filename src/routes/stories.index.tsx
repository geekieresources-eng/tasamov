import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { PageHero, Empty, CoverImage } from "@/components/site";
import { storiesQuery, formatDate } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import prayer from "@/assets/prayer.jpg";
import about from "@/assets/about.jpg";

export const Route = createFileRoute("/stories/")({
  head: () => pageHead("Stories & Testimonies", "Stories of hope, restoration and empowerment from the communities TASAMOV serves."),
  loader: ({ context }) => context.queryClient.ensureQueryData(storiesQuery),
  component: StoriesPage,
});

const CATS = ["Restoration", "Hope", "Empowerment", "Widowhood Support", "Children", "Community Impact"];

function StoriesPage() {
  const { data } = useSuspenseQuery(storiesQuery);
  const [cat, setCat] = useState("");
  const list = cat ? data.filter((s) => s.category === cat) : data;
  return (
    <>
      <PageHero eyebrow="Stories & testimonies" title="Stories of Hope" intro="Real people. Real restoration. Shared with consent and dignity." image={about} />
      <section className="container-page py-16">
        <div className="mb-10 flex flex-wrap gap-2">
          {["", ...CATS].map((c) => (
            <button key={c || "all"} onClick={() => setCat(c)} className={`border px-4 py-2 ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{c || "All"}</button>
          ))}
        </div>
        {list.length === 0 ? <Empty>Stories will be shared here as they are published.</Empty> : (
          <div className="grid gap-10 md:grid-cols-3">
            {list.map((s) => (
              <Link key={s.id} to="/stories/$slug" params={{ slug: s.slug }} className="group block">
                <div className="aspect-[4/3] overflow-hidden"><CoverImage src={s.cover_url} alt={s.title} fallback={prayer} className="transition-transform duration-700 group-hover:scale-105" /></div>
                <p className="eyebrow mt-4">{[s.category, formatDate(s.story_date)].filter(Boolean).join(" · ")}</p>
                <h2 className="mt-1 text-2xl text-primary">{s.title}</h2>
                <p className="mt-2 text-muted-foreground">{s.summary}</p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
