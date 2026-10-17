import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { settingsQuery, type SiteSettings } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/admin/settings")({ component: Settings });

const GROUPS: [string, [keyof SiteSettings, string][]][] = [
  ["Contact", [["phone", "Phone"], ["whatsapp", "WhatsApp number (with country code)"], ["whatsapp_secondary", "Second WhatsApp number (with country code)"], ["email", "Email"], ["address", "Physical address"], ["office_hours", "Office hours"], ["map_embed_url", "Map embed URL"]]],
  ["Social media (leave blank if no official account)", [["facebook", "Facebook"], ["instagram", "Instagram"], ["youtube", "YouTube"], ["tiktok", "TikTok"], ["x", "X"]]],
  ["Donations", [["bank_name", "Bank Name"], ["account_name", "Account Name"], ["account_number", "Account Number"], ["payment_gateway_url", "Payment gateway link"], ["donation_note", "Donation note"]]],
];

function Settings() {
  const { isAdmin } = Route.useRouteContext();
  const qc = useQueryClient();
  const { data, isLoading } = useQuery(settingsQuery);
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const next: Record<string, string> = { ...data };
    fd.forEach((v, k) => (next[k] = String(v).trim().slice(0, 500)));
    const { error } = await supabase.from("site_settings").update({ data: next }).eq("id", 1);
    if (error) { toast.error("Only administrators can change settings."); return; }
    toast.success("Settings saved");
    qc.invalidateQueries({ queryKey: ["site_settings"] });
  }
  if (isLoading) return <p>Loading…</p>;
  return (
    <form onSubmit={save} className="max-w-3xl space-y-10">
      <h1 className="text-4xl text-primary">Site Settings</h1>
      {!isAdmin && <p className="text-destructive">Only administrators can save these settings.</p>}
      {GROUPS.map(([g, fields]) => (
        <fieldset key={g} className="space-y-4 bg-card p-6 shadow-soft">
          <legend className="font-display text-2xl text-primary">{g}</legend>
          {fields.map(([k, l]) => (
            <div key={k} className="space-y-1"><Label htmlFor={k}>{l}</Label><Input id={k} name={k} defaultValue={data?.[k] ?? ""} /></div>
          ))}
        </fieldset>
      ))}
      <Button type="submit" size="lg">Save settings</Button>
    </form>
  );
}
