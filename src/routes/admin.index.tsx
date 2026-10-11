import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/")({ component: Dashboard });

const WIDGETS = [
  ["events", "Total Events"], ["photos", "Total Photos"], ["videos", "Total Videos"], ["stories", "Total Stories"],
  ["volunteers", "Volunteers"], ["partnership_requests", "Partnership Requests"], ["contact_messages", "Contact Messages"],
  ["donation_records", "Donation Records"], ["blog_posts", "Published Articles"],
] as const;

function Dashboard() {
  const { data } = useQuery({
    queryKey: ["admin-counts"],
    queryFn: async () => {
      const res = await Promise.all(WIDGETS.map(async ([t]) => {
        let q = supabase.from(t).select("*", { count: "exact", head: true });
        if (t === "blog_posts") q = (q as any).eq("published", true);
        const { count } = await q;
        return count ?? 0;
      }));
      const { count: upcoming } = await supabase.from("events").select("*", { count: "exact", head: true }).eq("status", "upcoming");
      return { counts: res, upcoming: upcoming ?? 0 };
    },
  });
  const chart = WIDGETS.map(([, l], i) => ({ name: l.replace("Total ", ""), value: data?.counts[i] ?? 0 }));
  return (
    <div>
      <h1 className="text-4xl text-primary">TASAMOV Admin Dashboard</h1>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {WIDGETS.map(([t, l], i) => (
          <Link key={t} to="/admin/$table" params={{ table: t }} className="bg-card p-5 shadow-soft">
            <p className="font-display text-4xl text-primary">{data?.counts[i] ?? "…"}</p>
            <p className="text-sm text-muted-foreground">{l}</p>
          </Link>
        ))}
        <div className="bg-primary p-5 text-primary-foreground"><p className="font-display text-4xl">{data?.upcoming ?? "…"}</p><p className="text-sm">Upcoming Events</p></div>
      </div>
      <div className="mt-10 h-80 bg-card p-6 shadow-soft">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chart}><XAxis dataKey="name" fontSize={11} /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="value" fill="var(--color-primary)" /></BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
