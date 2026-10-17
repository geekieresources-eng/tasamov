import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type Tables = Database["public"]["Tables"];
export type Row<T extends keyof Tables> = Tables[T]["Row"];

export type SiteSettings = Partial<
  Record<
    | "phone"
    | "whatsapp"
    | "whatsapp_secondary"
    | "email"
    | "address"
    | "office_hours"
    | "facebook"
    | "instagram"
    | "youtube"
    | "tiktok"
    | "x"
    | "bank_name"
    | "account_name"
    | "account_number"
    | "payment_gateway_url"
    | "donation_note"
    | "map_embed_url",
    string
  >
>;

export const settingsQuery = queryOptions({
  queryKey: ["site_settings"],
  queryFn: async () => {
    const { data } = await supabase.from("site_settings").select("data").eq("id", 1).maybeSingle();
    return (data?.data ?? {}) as SiteSettings;
  },
  staleTime: 60_000,
});

export const statsQuery = queryOptions({
  queryKey: ["impact_statistics"],
  queryFn: async () => {
    const { data } = await supabase
      .from("impact_statistics")
      .select("*")
      .eq("published", true)
      .order("sort_order");
    return data ?? [];
  },
});

export const programmesQuery = (featuredOnly = false) =>
  queryOptions({
    queryKey: ["programmes", featuredOnly],
    queryFn: async () => {
      let q = supabase.from("programmes").select("*").eq("published", true);
      if (featuredOnly) q = q.eq("featured", true);
      const { data } = await q.order("sort_order").order("programme_date", { ascending: false }).limit(featuredOnly ? 6 : 100);
      return data ?? [];
    },
  });

export const eventsQuery = queryOptions({
  queryKey: ["events"],
  queryFn: async () => {
    const { data } = await supabase
      .from("events")
      .select("*")
      .eq("published", true)
      .order("event_date", { ascending: false });
    return data ?? [];
  },
});

export const eventQuery = (slug: string) =>
  queryOptions({
    queryKey: ["event", slug],
    queryFn: async () => {
      const { data: event } = await supabase.from("events").select("*").eq("slug", slug).maybeSingle();
      if (!event) return null;
      const [{ data: photos }, { data: videos }] = await Promise.all([
        supabase.from("photos").select("*").eq("event_id", event.id).eq("published", true),
        supabase.from("videos").select("*").eq("event_id", event.id).eq("published", true),
      ]);
      return { event, photos: photos ?? [], videos: videos ?? [] };
    },
  });

export const albumsQuery = queryOptions({
  queryKey: ["photo_albums"],
  queryFn: async () => {
    const { data } = await supabase
      .from("photo_albums")
      .select("*")
      .eq("published", true)
      .order("album_date", { ascending: false });
    return data ?? [];
  },
});

export const photosQuery = queryOptions({
  queryKey: ["photos"],
  queryFn: async () => {
    const { data } = await supabase
      .from("photos")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false })
      .limit(500);
    return data ?? [];
  },
});

export const videosQuery = queryOptions({
  queryKey: ["videos"],
  queryFn: async () => {
    const { data } = await supabase
      .from("videos")
      .select("*")
      .eq("published", true)
      .order("video_date", { ascending: false });
    return data ?? [];
  },
});

export const storiesQuery = queryOptions({
  queryKey: ["stories"],
  queryFn: async () => {
    const { data } = await supabase
      .from("stories")
      .select("*")
      .eq("published", true)
      .order("story_date", { ascending: false });
    return data ?? [];
  },
});

export const storyQuery = (slug: string) =>
  queryOptions({
    queryKey: ["story", slug],
    queryFn: async () => {
      const { data } = await supabase.from("stories").select("*").eq("slug", slug).maybeSingle();
      return data;
    },
  });

export const testimonialsQuery = queryOptions({
  queryKey: ["testimonials"],
  queryFn: async () => {
    const { data } = await supabase
      .from("testimonials")
      .select("*")
      .eq("published", true)
      .order("sort_order");
    return data ?? [];
  },
});

export const postsQuery = queryOptions({
  queryKey: ["blog_posts"],
  queryFn: async () => {
    const { data } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("published", true)
      .order("published_at", { ascending: false });
    return data ?? [];
  },
});

export const postQuery = (slug: string) =>
  queryOptions({
    queryKey: ["post", slug],
    queryFn: async () => {
      const { data } = await supabase.from("blog_posts").select("*").eq("slug", slug).maybeSingle();
      return data;
    },
  });

export const teamQuery = queryOptions({
  queryKey: ["team_members"],
  queryFn: async () => {
    const { data } = await supabase
      .from("team_members")
      .select("*")
      .eq("published", true)
      .order("sort_order");
    return data ?? [];
  },
});

export const partnersQuery = queryOptions({
  queryKey: ["partners"],
  queryFn: async () => {
    const { data } = await supabase
      .from("partners")
      .select("*")
      .eq("published", true)
      .order("sort_order");
    return data ?? [];
  },
});

/** Turn a YouTube/Vimeo URL into an embeddable player URL. */
export function toEmbedUrl(url: string): { kind: "iframe" | "file"; src: string } {
  if (url.startsWith("/api/public/media/") || /\.(mp4|webm|ogg|mov|m4v)(\?|$)/i.test(url)) return { kind: "file", src: url };
  try {
    const u = new URL(url);
    const host = u.hostname.replace("www.", "");
    if (host === "youtube.com" || host === "m.youtube.com") {
      const id = u.searchParams.get("v") ?? u.pathname.split("/").pop();
      return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}` };
    }
    if (host === "youtu.be") return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed${u.pathname}` };
    if (host === "vimeo.com") return { kind: "iframe", src: `https://player.vimeo.com/video${u.pathname}` };
    if (host === "player.vimeo.com" || u.pathname.includes("/embed/")) return { kind: "iframe", src: url };
    if (/\.(mp4|webm|ogg)$/i.test(u.pathname)) return { kind: "file", src: url };
    return { kind: "iframe", src: url };
  } catch {
    return { kind: "iframe", src: url };
  }
}

export function youtubeThumb(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace("www.", "");
    let id: string | null = null;
    if (host === "youtube.com") id = u.searchParams.get("v");
    if (host === "youtu.be") id = u.pathname.slice(1);
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
  } catch {
    return null;
  }
}

export function formatDate(d?: string | null) {
  if (!d) return "";
  return new Date(d + (d.length === 10 ? "T00:00:00" : "")).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function whatsappLink(num?: string) {
  if (!num) return null;
  const digits = num.split(/[,;]/)[0]?.replace(/[^\d]/g, "").replace(/^2340/, "234");
  return digits ? `https://wa.me/${digits}` : null;
}

export const SERVICE_AREAS = [
  { title: "Evangelism & Gospel Outreach", text: "Sharing the Gospel of Jesus Christ and reaching communities with the message of salvation." },
  { title: "Prayer & Spiritual Development", text: "Prayer, teaching, discipleship and spiritual encouragement." },
  { title: "Widow & Widower Support", text: "Providing practical, emotional and spiritual support to widows and widowers." },
  { title: "Orphan & Vulnerable Children Support", text: "Supporting orphans, fatherless and motherless children and vulnerable young people." },
  { title: "Humanitarian Relief", text: "Food, clothing, medical and essential-material support for people experiencing hardship." },
  { title: "Education & Empowerment", text: "Helping people develop skills, confidence, purpose and opportunities for a better future." },
  { title: "Community Outreach", text: "Organising community-based interventions that demonstrate practical Christian love." },
  { title: "Purpose & Restoration", text: "Helping vulnerable people rediscover dignity, purpose and their God-given potential." },
];

export const VISION =
  "To see people across nations saved, restored, empowered, and transformed through the love and power of Jesus Christ, with widows, widowers, fatherless, motherless, orphans, and the less privileged lifted from the place of need and uncertainty to a place of dignity, purpose, and impact.";

export const MISSION =
  "To spread the undiluted Gospel of Jesus Christ through evangelism, teaching, prayer, and the power of the Holy Spirit; demonstrating Christ’s love by providing spiritual and practical support to widows, widowers, fatherless, motherless, orphans, and the less privileged. Rescuing the downtrodden and helping them discover their God-given purpose and rise to their full potential (James 1:27).";

export const JAMES_1_27 =
  "Religion that God our Father accepts as pure and faultless is this: to look after orphans and widows in their distress and to keep oneself from being polluted by the world.";
