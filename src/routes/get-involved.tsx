import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { PageHero, SectionHead } from "@/components/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/seo";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/get-involved")({
  head: () => pageHead("Get Involved", "Volunteer with TASAMOV or partner with us as a church, NGO, business, foundation or individual."),
  component: GetInvolved,
});

const AREAS = ["Evangelism", "Prayer", "Humanitarian outreach", "Medical support", "Education", "Media", "Logistics", "Fundraising", "Administration", "Community development"];
const ORG_TYPES = ["Church", "NGO", "Foundation", "Business", "Corporate organisation", "Government agency", "Development organisation", "Individual philanthropist"];
const PARTNER_TYPES = ["Become a Strategic Partner", "Sponsor an Outreach", "Corporate Social Responsibility Partnership", "Community Development Partnership", "Faith-Based Partnership"];

const volSchema = z.object({
  full_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).optional(),
  location: z.string().trim().max(120).optional(),
  area_of_interest: z.string().max(80).optional(),
  skills: z.string().trim().max(1000).optional(),
  availability: z.string().trim().max(200).optional(),
  motivation: z.string().trim().max(2000).optional(),
  consent: z.literal(true),
});
const partnerSchema = z.object({
  organisation: z.string().trim().min(2).max(160),
  contact_name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).optional(),
  organisation_type: z.string().max(80).optional(),
  partnership_type: z.string().max(80).optional(),
  message: z.string().trim().max(2000).optional(),
});

export function Field({ label, name, children, required }: { label: string; name: string; children?: React.ReactNode; required?: boolean }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={name} className="text-base">{label}{required && <span className="text-destructive"> *</span>}</Label>
      {children ?? <Input id={name} name={name} required={required} className="h-12" />}
    </div>
  );
}

function formData(e: FormEvent<HTMLFormElement>) {
  const fd = new FormData(e.currentTarget);
  const o: Record<string, unknown> = {};
  fd.forEach((v, k) => { if (typeof v === "string" && v !== "" && k !== "website_hp") o[k] = v; });
  return { o, honeypot: fd.get("website_hp") };
}

const Honeypot = () => <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />;

function GetInvolved() {
  const [busy, setBusy] = useState<string | null>(null);

  async function submitVol(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { o, honeypot } = formData(e);
    if (honeypot) return;
    const parsed = volSchema.safeParse({ ...o, consent: o["consent"] === "on" });
    if (!parsed.success) { toast.error("Please complete the required fields and consent."); return; }
    setBusy("vol");
    const { error } = await supabase.from("volunteers").insert(parsed.data as never);
    setBusy(null);
    if (error) { toast.error("Could not submit. Please try again."); return; }
    toast.success("Thank you! Our team will be in touch.");
    e.currentTarget?.reset();
  }
  async function submitPartner(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { o, honeypot } = formData(e);
    if (honeypot) return;
    const parsed = partnerSchema.safeParse(o);
    if (!parsed.success) { toast.error("Please complete the required fields."); return; }
    setBusy("p");
    const { error } = await supabase.from("partnership_requests").insert(parsed.data as never);
    setBusy(null);
    if (error) { toast.error("Could not submit. Please try again."); return; }
    toast.success("Thank you for your interest in partnering with TASAMOV.");
    e.currentTarget?.reset();
  }

  return (
    <>
      <PageHero eyebrow="Get involved" title="You Can Make a Difference" intro="Give your time, skills or partnership to bring hope and dignity to people in need." image={hero} />
      <section id="volunteer" className="container-page grid gap-14 py-24 md:grid-cols-[1fr_1.4fr]">
        <SectionHead eyebrow="Volunteer" title="Join our outreach family" intro="Serve alongside TASAMOV in evangelism, prayer, humanitarian outreach and more." />
        <form onSubmit={submitVol} className="grid gap-5 sm:grid-cols-2">
          <Honeypot />
          <Field label="Full Name" name="full_name" required />
          <Field label="Email" name="email" required><Input id="email" name="email" type="email" required className="h-12" /></Field>
          <Field label="Phone" name="phone" />
          <Field label="Location" name="location" />
          <Field label="Area of Interest" name="area_of_interest">
            <select id="area_of_interest" name="area_of_interest" className="h-12 w-full border border-input bg-background px-3">
              <option value="">Select…</option>{AREAS.map((a) => <option key={a}>{a}</option>)}
            </select>
          </Field>
          <Field label="Availability" name="availability" />
          <div className="sm:col-span-2"><Field label="Skills" name="skills"><Textarea id="skills" name="skills" maxLength={1000} /></Field></div>
          <div className="sm:col-span-2"><Field label="Why would you like to volunteer?" name="motivation"><Textarea id="motivation" name="motivation" rows={4} maxLength={2000} /></Field></div>
          <label className="flex items-start gap-3 sm:col-span-2">
            <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 accent-[var(--color-primary)]" />
            <span>I consent to TASAMOV storing my details to contact me about volunteering.</span>
          </label>
          <Button type="submit" size="lg" disabled={busy === "vol"} className="sm:col-span-2 sm:justify-self-start">Submit Application</Button>
        </form>
      </section>
      <section id="partner" className="bg-ivory py-24">
        <div className="container-page grid gap-14 md:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHead eyebrow="Partnership" title="Partner With TASAMOV" intro="For churches, NGOs, foundations, businesses, corporate organisations, government agencies, development organisations and individual philanthropists." />
            <ul className="space-y-2">{PARTNER_TYPES.map((p) => <li key={p} className="border-l-2 border-gold pl-3">{p}</li>)}</ul>
          </div>
          <form onSubmit={submitPartner} className="grid gap-5 sm:grid-cols-2">
            <Honeypot />
            <Field label="Organisation" name="organisation" required />
            <Field label="Contact Name" name="contact_name" required />
            <Field label="Email" name="email" required><Input id="p-email" name="email" type="email" required className="h-12" /></Field>
            <Field label="Phone" name="phone"><Input id="p-phone" name="phone" className="h-12" /></Field>
            <Field label="Organisation Type" name="organisation_type">
              <select id="organisation_type" name="organisation_type" className="h-12 w-full border border-input bg-background px-3"><option value="">Select…</option>{ORG_TYPES.map((a) => <option key={a}>{a}</option>)}</select>
            </Field>
            <Field label="Partnership Type" name="partnership_type">
              <select id="partnership_type" name="partnership_type" className="h-12 w-full border border-input bg-background px-3"><option value="">Select…</option>{PARTNER_TYPES.map((a) => <option key={a}>{a}</option>)}</select>
            </Field>
            <div className="sm:col-span-2"><Field label="Message" name="message"><Textarea id="message" name="message" rows={4} maxLength={2000} /></Field></div>
            <Button type="submit" size="lg" disabled={busy === "p"} className="sm:col-span-2 sm:justify-self-start">Send Partnership Request</Button>
          </form>
        </div>
      </section>
    </>
  );
}
