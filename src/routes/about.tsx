import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PageHero, SectionHead, Empty, GetInvolvedBand } from "@/components/site";
import { Button } from "@/components/ui/button";
import { teamQuery, partnersQuery } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import about from "@/assets/about.jpg";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About Us", "Who TASAMOV is: a Christian evangelical and humanitarian ministry serving widows, orphans and vulnerable families."),
  loader: ({ context: { queryClient: q } }) => Promise.all([q.ensureQueryData(teamQuery), q.ensureQueryData(partnersQuery)]),
  component: AboutPage,
});

const SERVES = ["Widows", "Widowers", "Orphans", "Fatherless children", "Motherless children", "Vulnerable families", "Less privileged persons", "Downtrodden members of society"];

function AboutPage() {
  const { data: team } = useSuspenseQuery(teamQuery);
  const { data: partners } = useSuspenseQuery(partnersQuery);
  return (
    <>
      <PageHero eyebrow="About TASAMOV" title="Who We Are" intro="Tabitha Sisters and Men of Valour Evangelical Ministry." image={about} />
      <section className="container-page grid gap-14 py-24 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-xl leading-relaxed">
            TASAMOV is a Christian evangelical and humanitarian ministry committed to spreading the Gospel of Jesus Christ while demonstrating Christ's love through practical service to vulnerable and underserved people.
          </p>
          <p className="mt-6 text-muted-foreground">
            Our name honours Tabitha (Acts 9:36), who was "always doing good and helping the poor", and the men of valour who stand with courage for the vulnerable. Our work is shaped by James 1:27 — caring for orphans and widows in their distress.
          </p>
          <Button asChild className="mt-8"><Link to="/mission">Read Our Vision & Mission</Link></Button>
        </div>
        <div className="bg-ivory p-8">
          <h2 className="text-2xl text-primary">We serve</h2>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {SERVES.map((s) => <li key={s} className="border-l-2 border-gold pl-3">{s}</li>)}
          </ul>
        </div>
      </section>

      <section className="bg-ivory py-24">
        <div className="container-page">
          <SectionHead eyebrow="Leadership" title="Our Leadership" />
          {team.length === 0 ? (
            <Empty>[Leadership Information] — profiles will be published once provided by TASAMOV.</Empty>
          ) : (
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((m) => (
                <article key={m.id}>
                  <div className="aspect-[4/5] overflow-hidden bg-muted">{m.photo_url && <img src={m.photo_url} alt={m.name} loading="lazy" className="h-full w-full object-cover" />}</div>
                  <h3 className="mt-4 text-2xl text-primary">{m.name}</h3>
                  <p className="text-sm font-semibold uppercase tracking-wider text-gold">{m.position}</p>
                  {m.responsibility && <p className="mt-2 text-sm text-muted-foreground">{m.responsibility}</p>}
                  {m.bio && <p className="mt-2 text-muted-foreground">{m.bio}</p>}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="container-page py-24">
        <SectionHead eyebrow="Partners" title="Our Partners & Supporters" />
        {partners.length === 0 ? (
          <Empty>Partner organisations will be listed here.</Empty>
        ) : (
          <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-4">
            {partners.map((p) => (
              <a key={p.id} href={p.website || undefined} target="_blank" rel="noopener noreferrer" className="flex h-36 items-center justify-center bg-background p-6 grayscale hover:grayscale-0">
                {p.logo_url ? <img src={p.logo_url} alt={p.name} loading="lazy" className="max-h-16 object-contain" /> : <span className="font-display text-xl text-primary">{p.name}</span>}
              </a>
            ))}
          </div>
        )}
      </section>
      <GetInvolvedBand />
    </>
  );
}
