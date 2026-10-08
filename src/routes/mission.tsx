import { createFileRoute } from "@tanstack/react-router";
import { PageHero, GetInvolvedBand } from "@/components/site";
import { VISION, MISSION, JAMES_1_27 } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import prayer from "@/assets/prayer.jpg";

export const Route = createFileRoute("/mission")({
  head: () => pageHead("Our Vision & Mission", "The vision and mission of TASAMOV, grounded in James 1:27."),
  component: MissionPage,
});

function MissionPage() {
  return (
    <>
      <PageHero eyebrow="Our mission" title="Vision & Mission" image={prayer} />
      <section className="container-page grid gap-12 py-24 md:grid-cols-2">
        {[["Our Vision", VISION], ["Our Mission", MISSION]].map(([t, b]) => (
          <article key={t} className="border-t-4 border-gold bg-card p-10 shadow-soft">
            <h2 className="text-4xl text-primary">{t}</h2>
            <p className="mt-6 text-xl leading-relaxed">{b}</p>
          </article>
        ))}
      </section>
      <section className="bg-gold-soft py-20">
        <figure className="container-page max-w-3xl text-center">
          <blockquote className="font-display text-3xl italic leading-snug text-primary">“{JAMES_1_27}”</blockquote>
          <figcaption className="eyebrow mt-6">James 1:27</figcaption>
        </figure>
      </section>
      <section className="container-page py-20 text-center">
        <p className="font-display text-2xl text-primary">Dignity → Hope → Restoration → Empowerment → Purpose → Transformation</p>
      </section>
      <GetInvolvedBand />
    </>
  );
}
