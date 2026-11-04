import { useState, useEffect, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Menu, X, ChevronLeft, ChevronRight, Share2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { settingsQuery, toEmbedUrl, whatsappLink, type Row } from "@/lib/content";
import logoAsset from "@/assets/tasamov_logo.png.asset.json";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/mission", label: "Our Mission" },
  { to: "/what-we-do", label: "What We Do" },
  { to: "/impact", label: "Our Impact" },
  { to: "/events", label: "Events" },
  { to: "/media", label: "Media" },
  { to: "/stories", label: "Stories" },
  { to: "/news", label: "News" },
  { to: "/get-involved", label: "Get Involved" },
  { to: "/contact", label: "Contact" },
] as const;

/** Crest scale steps: smallest for tight rails, largest for the footer. */
const LOGO_SIZES = {
  sm: {
    crest: "h-8 sm:h-9",
    word: "text-lg sm:text-xl",
    tag: "text-[0.55rem] tracking-[0.1em] sm:text-[0.6rem] sm:tracking-[0.14em]",
    gap: "gap-2.5",
  },
  md: {
    crest: "h-9 sm:h-11 lg:h-12",
    word: "text-lg sm:text-xl",
    tag: "text-[0.55rem] tracking-[0.1em] sm:text-[0.62rem] sm:tracking-[0.15em] lg:text-[0.68rem] lg:tracking-[0.18em]",
    gap: "gap-2.5 sm:gap-3",
  },
  lg: {
    crest: "h-11 sm:h-12 lg:h-14",
    word: "text-xl sm:text-2xl",
    tag: "text-[0.58rem] tracking-[0.12em] sm:text-[0.66rem] sm:tracking-[0.16em] lg:text-[0.72rem] lg:tracking-[0.2em]",
    gap: "gap-3",
  },
} as const;

const LOGO_TONES = {
  primary: { word: "text-primary", tag: "text-muted-foreground" },
  light: { word: "text-primary-foreground", tag: "text-primary-foreground/70" },
  sidebar: { word: "text-sidebar-primary", tag: "text-sidebar-foreground/70" },
} as const;

export function Logo({
  color = "primary",
  size = "md",
  label = "TASAMOV",
  tagline = true,
  asLink = true,
  className = "",
}: {
  color?: keyof typeof LOGO_TONES;
  size?: keyof typeof LOGO_SIZES;
  label?: string;
  tagline?: boolean;
  asLink?: boolean;
  className?: string;
}) {
  const s = LOGO_SIZES[size];
  const t = LOGO_TONES[color];
  const body = (
    <>
      <img
        src={logoAsset.url}
        alt=""
        width={220}
        height={190}
        className={`${s.crest} w-auto shrink-0 object-contain`}
      />
      <span className="min-w-0 leading-tight">
        <span className={`block truncate font-display font-bold tracking-wide ${s.word} ${t.word}`}>{label}</span>
        {tagline && (
          <span className={`mt-0.5 block truncate uppercase ${s.tag} ${t.tag}`}>
            Tabitha Sisters & Men of Valour
          </span>
        )}
      </span>
    </>
  );
  const cls = `flex min-w-0 items-center ${s.gap} ${className}`;
  return asLink ? (
    <Link to="/" className={cls} aria-label={`${label} home`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-gold focus:p-2">
        Skip to content
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-3 sm:h-20 sm:gap-6">
        <Logo size="md" />
        <nav aria-label="Main" className="hidden items-center gap-3 xl:flex">
          {NAV.slice(1).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="whitespace-nowrap text-[0.88rem] font-medium text-foreground/80 hover:text-primary"
              activeProps={{ className: "text-primary underline decoration-gold decoration-2 underline-offset-8" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant="gold" className="hidden sm:inline-flex">
            <Link to="/donate">Donate</Link>
          </Button>
          <button
            className="grid h-10 w-10 shrink-0 place-items-center sm:h-11 sm:w-11 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border bg-background sm:max-h-[calc(100vh-5rem)] xl:hidden">
          <ul className="container-page grid gap-0.5 py-3">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className="block py-2.5 font-display text-base font-semibold text-primary sm:py-3 sm:text-lg"
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 pb-1">
              <Button asChild variant="gold" size="lg" className="w-full">
                <Link to="/donate">Donate</Link>
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { data: s = {} } = useQuery(settingsQuery);
  const socials = (["facebook", "instagram", "youtube", "tiktok", "x"] as const).filter((k) => s[k]);
  return (
    <footer className="bg-primary-deep text-primary-foreground">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 sm:gap-12 sm:py-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.3fr)] lg:py-16">
        <div className="min-w-0 sm:col-span-2 lg:col-span-1">
          <Logo color="light" size="lg" />
          <p className="mt-5 max-w-md text-primary-foreground/75 md:mt-6">
            A Christian evangelical and humanitarian ministry lifting people from a place of need to a place of
            dignity, purpose and impact.
          </p>
          <p className="mt-4 font-display text-lg italic text-gold">James 1:27</p>
        </div>
        <div className="min-w-0">
          <h2 className="eyebrow mb-4">Explore</h2>
          <ul className="space-y-2 break-words text-primary-foreground/80">
            {NAV.slice(1, 9).map((n) => (
              <li key={n.to}><Link to={n.to} className="hover:text-gold">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          <h2 className="eyebrow mb-4">Contact</h2>
          <ul className="space-y-2 break-words text-primary-foreground/80">
            <li>{s.phone || "[Official Phone Number]"}</li>
            <li>{s.email || "[Official Email Address]"}</li>
            <li>{s.address || "[Office Address]"}</li>
            {s.office_hours && <li>{s.office_hours}</li>}
            {[s.whatsapp, s.whatsapp_secondary].filter((n): n is string => !!n).map((n) => <li key={n}><a href={whatsappLink(n) ?? "#"} target="_blank" rel="noopener noreferrer">WhatsApp: {n}</a></li>)}
          </ul>
          {socials.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-3 text-sm">
              {socials.map((k) => (
                <li key={k}>
                  <a href={s[k]} target="_blank" rel="noopener noreferrer" className="capitalize hover:text-gold">{k}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-page flex flex-col justify-between gap-2 py-5 text-sm text-primary-foreground/60 sm:flex-row sm:py-6">
          <span>© {new Date().getFullYear()} Tabitha Sisters and Men of Valour Evangelical Ministry</span>
          <Link to="/admin" className="hover:text-gold">Admin</Link>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  const { data: s = {} } = useQuery(settingsQuery);
  const link = whatsappLink(s.whatsapp);
  if (!link) return null;
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-hope px-5 py-3 font-semibold text-hope-foreground shadow-soft"
    >
      <MessageCircle className="h-5 w-5" /> <span className="hidden sm:inline">Chat With TASAMOV on WhatsApp</span>
    </a>
  );
}

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image?: string }) {
  return (
    <section className="relative overflow-hidden bg-primary-deep text-primary-foreground">
      {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />}
      <div className="container-page relative py-20 md:py-28">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-5xl animate-rise md:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-primary-foreground/80 animate-rise">{intro}</p>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, intro, center }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-4xl text-primary md:text-5xl">{title}</h2>
      <span className={`gold-rule mt-5 ${center ? "mx-auto" : ""}`} />
      {intro && <p className="mt-5 text-lg text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-sm border border-dashed border-gold/60 bg-gold-soft/40 px-6 py-12 text-center text-muted-foreground">
      {children}
    </div>
  );
}

export function VideoEmbed({ url, title }: { url: string; title: string }) {
  const e = toEmbedUrl(url);
  return (
    <div className="aspect-video w-full overflow-hidden bg-primary-deep">
      {e.kind === "file" ? (
        <video src={e.src} controls className="h-full w-full" title={title} />
      ) : (
        <iframe
          src={e.src}
          title={title}
          className="h-full w-full"
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      )}
    </div>
  );
}

export function ShareButtons({ title }: { title: string }) {
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(window.location.href), []);
  const enc = encodeURIComponent;
  const links = [
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${enc(title + " " + url)}` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <Share2 className="h-4 w-4 text-gold" aria-hidden />
      <span className="font-semibold">Share:</span>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="underline decoration-gold underline-offset-4 hover:text-primary">
          {l.label}
        </a>
      ))}
    </div>
  );
}

export function Lightbox({ photos, index, onClose, onIndex }: { photos: Row<"photos">[]; index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const p = photos[index];
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % photos.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [index, photos.length, onClose, onIndex]);
  if (!p) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-50 flex flex-col bg-primary-deep/95 text-primary-foreground">
      <div className="flex justify-end p-4">
        <button onClick={onClose} aria-label="Close viewer" className="grid h-11 w-11 place-items-center"><X /></button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-14">
        <button onClick={() => onIndex((index - 1 + photos.length) % photos.length)} aria-label="Previous photo" className="absolute left-2 grid h-11 w-11 place-items-center"><ChevronLeft /></button>
        <img src={p.file_url} alt={p.alt_text || p.caption || ""} className="max-h-[78vh] max-w-full object-contain" />
        <button onClick={() => onIndex((index + 1) % photos.length)} aria-label="Next photo" className="absolute right-2 grid h-11 w-11 place-items-center"><ChevronRight /></button>
      </div>
      <div className="container-page py-5 text-center">
        {p.title && <p className="font-display text-xl">{p.title}</p>}
        {p.caption && <p className="text-primary-foreground/75">{p.caption}</p>}
        <p className="text-sm text-gold">{[p.location, p.taken_on].filter(Boolean).join(" · ")}</p>
      </div>
    </div>
  );
}

export function CoverImage({ src, alt, fallback, className = "" }: { src?: string | null; alt: string; fallback: string; className?: string }) {
  return <img src={src || fallback} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />;
}

export function GetInvolvedBand() {
  const paths = [
    { t: "Donate", d: "Support TASAMOV's humanitarian and evangelical work.", to: "/donate", v: "gold" as const },
    { t: "Volunteer", d: "Join TASAMOV's outreach and community activities.", to: "/get-involved", v: "onDark" as const },
    { t: "Partner With Us", d: "Churches, NGOs, businesses, foundations and individuals.", to: "/get-involved", v: "onDark" as const },
    { t: "Support an Outreach", d: "Contribute resources to specific programmes.", to: "/donate", v: "onDark" as const },
  ];
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-page py-20 md:py-28">
        <p className="eyebrow">Get involved</p>
        <h2 className="mt-3 max-w-2xl text-4xl md:text-5xl">You Can Make a Difference</h2>
        <div className="mt-12 grid gap-px overflow-hidden bg-primary-foreground/15 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map((p) => (
            <div key={p.t} className="flex min-w-0 flex-col bg-primary p-6 sm:p-8">
              <h3 className="text-2xl">{p.t}</h3>
              <p className="mt-3 flex-1 text-primary-foreground/75">{p.d}</p>
              <Button asChild variant={p.v} className="mt-6 w-full self-start whitespace-normal justify-center sm:w-auto sm:self-start">
                <Link to={p.to}>{p.t}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
