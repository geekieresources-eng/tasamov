import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { PageHero } from "@/components/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { settingsQuery, whatsappLink } from "@/lib/content";
import { pageHead } from "@/lib/seo";
import prayer from "@/assets/prayer.jpg";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Contact TASAMOV by phone, WhatsApp, email or our contact form."),
  loader: ({ context }) => context.queryClient.ensureQueryData(settingsQuery),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).optional(),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(2).max(3000),
});

function ContactPage() {
  const { data: s } = useSuspenseQuery(settingsQuery);
  const [busy, setBusy] = useState(false);
  const whatsappNumbers = [s.whatsapp, s.whatsapp_secondary].filter((n): n is string => !!n);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("website_hp")) return;
    const o: Record<string, unknown> = {};
    fd.forEach((v, k) => { if (v !== "" && k !== "website_hp") o[k] = v; });
    const p = schema.safeParse(o);
    if (!p.success) { toast.error("Please fill in your name, a valid email and a message."); return; }
    setBusy(true);
    const { error } = await supabase.from("contact_messages").insert(p.data as never);
    setBusy(false);
    if (error) { toast.error("Could not send. Please try again."); return; }
    toast.success("Message sent. Thank you for reaching out.");
    form.reset();
  }

  const items = [
    ["Phone", s.phone || "[Official Phone Number]"],
    ["WhatsApp", s.whatsapp || "[Official WhatsApp Number]"],
    ...(s.whatsapp_secondary ? [["WhatsApp", s.whatsapp_secondary]] : []),
    ["Email", s.email || "[Official Email Address]"],
    ["Address", s.address || "[Office Address]"],
    ["Office Hours", s.office_hours || "[Office Hours]"],
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="Contact TASAMOV" image={prayer} />
      <section className="container-page grid gap-14 py-24 md:grid-cols-2">
        <div>
          <dl className="space-y-6">
            {items.map(([k, v], i) => <div key={`${k}-${i}`}><dt className="eyebrow">{k}</dt><dd className="mt-1 break-words font-display text-2xl text-primary">{v}</dd></div>)}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">{whatsappNumbers.map((number) => <Button key={number} asChild variant="hope"><a href={whatsappLink(number) ?? "#"} target="_blank" rel="noopener noreferrer">WhatsApp {number}</a></Button>)}</div>
          {s.map_embed_url && <iframe src={s.map_embed_url} title="TASAMOV location map" className="mt-10 aspect-video w-full" loading="lazy" />}
        </div>
        <form onSubmit={submit} className="space-y-4 bg-card p-8 shadow-soft">
          <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <Input name="name" placeholder="Name *" required aria-label="Name" className="h-12" />
          <Input name="email" type="email" placeholder="Email *" required aria-label="Email" className="h-12" />
          <Input name="phone" placeholder="Phone" aria-label="Phone" className="h-12" />
          <Input name="subject" placeholder="Subject" aria-label="Subject" className="h-12" />
          <Textarea name="message" placeholder="Message *" required rows={6} maxLength={3000} aria-label="Message" />
          <Button type="submit" size="lg" disabled={busy}>Send Message</Button>
        </form>
      </section>
    </>
  );
}
