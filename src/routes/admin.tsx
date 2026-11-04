import { createFileRoute, Link, Outlet, redirect, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ADMIN_TABLES } from "@/lib/admin-config";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({ meta: [{ title: "TASAMOV Admin Dashboard" }, { name: "robots", content: "noindex" }] }),
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id);
    return { user: data.user, isStaff: (roles ?? []).length > 0, isAdmin: (roles ?? []).some((r) => r.role === "admin") };
  },
  component: AdminLayout,
});

function AdminLayout() {
  const { user, isStaff } = Route.useRouteContext();
  const qc = useQueryClient();
  const navigate = useNavigate();
  async function signOut() {
    await qc.cancelQueries(); qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }
  if (!isStaff) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6 text-center">
        <div>
          <h1 className="text-3xl text-primary">Access pending</h1>
          <p className="mt-3 text-muted-foreground">Signed in as {user.email}. An administrator must grant you access.</p>
          <Button className="mt-6" onClick={signOut}>Sign out</Button>
        </div>
      </div>
    );
  }
  const link = "block px-4 py-2 text-sidebar-foreground/80 hover:bg-sidebar-accent";
  const active = { className: "bg-sidebar-accent text-sidebar-primary" };
  return (
    <div className="min-h-screen md:grid md:grid-cols-[16rem_1fr]">
      <aside className="bg-sidebar text-sidebar-foreground md:min-h-screen">
        <div className="border-b border-sidebar-border/70 px-4 py-3.5 md:px-5 md:py-5">
          <Logo color="sidebar" size="sm" label="TASAMOV Admin" tagline={false} asLink={false} />
        </div>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-3 text-sm md:block md:px-3 md:pb-4 md:pt-2">
          <Link to="/admin" activeOptions={{ exact: true }} className={link} activeProps={active}>Dashboard</Link>
          {ADMIN_TABLES.map((t) => (
            <Link key={t.table} to="/admin/$table" params={{ table: t.table }} className={link} activeProps={active}>{t.label}</Link>
          ))}
          <Link to="/admin/settings" className={link} activeProps={active}>Site Settings</Link>
          <Link to="/" className={link}>View website</Link>
          <button onClick={signOut} className={`${link} w-full text-left`}>Sign out</button>
        </nav>
      </aside>
      <div className="bg-ivory p-4 sm:p-6 md:p-10"><Outlet /></div>
    </div>
  );
}
