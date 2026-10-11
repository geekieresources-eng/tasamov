import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { PageHero, SectionHead } from "@/components/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { settingsQuery, programmesQuery } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import about from "@/assets/about.jpg";

export const Route = createFileRoute("/donate")({
  head: () => pageHead("Donate — Give Hope", "Support TASAMOV's humanitarian and evangelical work through one-time, recurring or project donations."),
  loader: ({ context: { queryClient: q } }) => Promise.all([q.ensureQueryData(settingsQuery), q.ensureQueryData(programmesQuery(false))]),
  component: DonatePage,
});

const schema = z.object({
  donor_name: z.string().trim().max(120).optional(),
  email: z.string().trim().email().max(255).optional(),
  amount: z.coerce.number().positive().max(1e10),
  currency: z.enum(["NGN", "USD", "GBP", "EUR"]),
  frequency: z.enum(["one-time", "monthly"]),
  designation: z.string().max(160).optional(),
  method: z.string().max(60).optional(),
});

function DonatePage() {
  const { data: s } = useSuspenseQuery(settingsQuery);
  const { data: programmes } = useSuspenseQuery(programmesQuery(false));
  const [freq, setFreq] = useState<"one-time" | "monthly">("one-time");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const o: Record<string, unknown> = { frequency: freq };
    fd.forEach((v, k) => { if (v !== "") o[k] = v; });
    const p = schema.safeParse(o);
    if (!p.success) { toast.error("Please enter a valid amount."); return; }
    setBusy(true);
    const { error } = await supabase.from("donation_records").insert(p.data as never);
    setBusy(false);
    if (error) { toast.error("Could not record your pledge."); return; }
    toast.success("Thank you! Your pledge has been recorded.");
    if (s.payment_gateway_url) window.open(s.payment_gateway_url, "_blank", "noopener");
  }

  const bank = [["Bank Name", s.bank_name], ["Account Name", s.account_name], ["Account Number", s.account_number]];
  return (
    <>
      <PageHero eyebrow="Donate" title="Give Hope" intro="Your support helps TASAMOV demonstrate the love of Christ by providing spiritual and practical support to people in need." image={about} />
      <section className="container-page grid gap-14 py-24 md:grid-cols-2">
        <div>
          <SectionHead eyebrow="Bank transfer" title="Give directly" />
          <dl className="divide-y divide-border border-y border-border">
            {bank.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-4"><dt className="font-semibold">{k}</dt><dd className="text-right font-display text-xl text-primary">{v || `[${k}]`}</dd></div>
            ))}
          </dl>
          {s.donation_note && <p className="mt-6 text-muted-foreground">{s.donation_note}</p>}
          <p className="mt-6 text-sm text-muted-foreground">Please confirm donation details only through TASAMOV's official channels.</p>
        </div>
        <form onSubmit={submit} className="space-y-5 border-t-4 border-gold bg-card p-8 shadow-soft">
          <h2 className="text-3xl text-primary">Make a pledge</h2>
          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Frequency">
            {(["one-time", "monthly"] as const).map((f) => (
              <button type="button" key={f} role="radio" aria-checked={freq === f} onClick={() => setFreq(f)} className={`h-12 border font-semibold capitalize ${freq === f ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{f === "monthly" ? "Monthly" : "One-time"}</button>
            ))}
          </div>
          <div className="grid grid-cols-[7rem_1fr] gap-2">
            <select name="currency" aria-label="Currency" className="h-12 border border-input bg-background px-3"><option>NGN</option><option>USD</option><option>GBP</option><option>EUR</option></select>
            <Input name="amount" type="number" min="1" step="any" required placeholder="Amount" aria-label="Amount" className="h-12" />
          </div>
          <div className="space-y-2"><Label htmlFor="designation">Support a specific project (optional)</Label>
            <select id="designation" name="designation" className="h-12 w-full border border-input bg-background px-3"><option value="">Where most needed</option>{programmes.map((p) => <option key={p.id}>{p.title}</option>)}</select>
          </div>
          <Input name="donor_name" placeholder="Your name (optional)" className="h-12" aria-label="Name" />
          <Input name="email" type="email" placeholder="Email (optional)" className="h-12" aria-label="Email" />
          <input type="hidden" name="method" value={s.payment_gateway_url ? "online" : "bank transfer"} />
          <Button type="submit" variant="gold" size="lg" disabled={busy} className="w-full">{s.payment_gateway_url ? "Continue to payment" : "Record my pledge"}</Button>
          {!s.payment_gateway_url && <p className="text-sm text-muted-foreground">Online payment will be available once TASAMOV configures a payment gateway. Please use bank transfer for now.</p>}
        </form>
      </section>
    </>
  );
}
