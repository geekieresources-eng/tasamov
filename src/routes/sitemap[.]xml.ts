import { createFileRoute } from "@tanstack/react-router";

const PAGES = ["", "about", "mission", "what-we-do", "impact", "events", "media", "stories", "news", "get-involved", "donate", "contact"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const { createClient } = await import("@supabase/supabase-js");
        const sb = createClient(process.env["SUPABASE_URL"]!, process.env["SUPABASE_PUBLISHABLE_KEY"]!, {
          auth: { persistSession: false, autoRefreshToken: false },
        });
        const [e, s, p] = await Promise.all([
          sb.from("events").select("slug").eq("published", true),
          sb.from("stories").select("slug").eq("published", true),
          sb.from("blog_posts").select("slug").eq("published", true),
        ]);
        const urls = [
          ...PAGES.map((x) => `${origin}/${x}`),
          ...(e.data ?? []).map((r) => `${origin}/events/${r.slug}`),
          ...(s.data ?? []).map((r) => `${origin}/stories/${r.slug}`),
          ...(p.data ?? []).map((r) => `${origin}/news/${r.slug}`),
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${u}</loc></url>`).join("")}</urlset>`;
        return new Response(xml, { headers: { "content-type": "application/xml" } });
      },
    },
  },
});
