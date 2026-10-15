import { createFileRoute, notFound } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { ADMIN_TABLES, RELATION_SOURCES, type FieldDef, type TableDef } from "@/lib/admin-config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { VideoEmbed } from "@/components/site";

export const Route = createFileRoute("/admin/$table")({
  beforeLoad: ({ params }) => {
    const def = ADMIN_TABLES.find((t) => t.table === params.table);
    if (!def) throw notFound();
    return { def };
  },
  component: TableAdmin,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRow = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as any;

const MAX_BYTES = 10 * 1024 * 1024;
const MAX_VIDEO_BYTES = 50 * 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const VIDEO_TYPES = ["video/mp4", "video/webm", "video/ogg", "video/quicktime"];

function slugify(s: string) {
  return s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").slice(0, 80);
}

async function uploadFile(file: File, kind: "image" | "video", onProgress?: (p: number) => void): Promise<string> {
  const types = kind === "image" ? TYPES : VIDEO_TYPES;
  const max = kind === "image" ? MAX_BYTES : MAX_VIDEO_BYTES;
  if (!types.includes(file.type)) throw new Error(kind === "image" ? "Only JPG, PNG, WebP or GIF images are allowed." : "Only MP4, WebM, OGG or MOV videos are allowed.");
  if (file.size > max) throw new Error(kind === "image" ? "Images must be 10MB or smaller." : "Videos must be 50MB or smaller. For longer videos, upload to YouTube and paste the link.");
  const ext = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || (kind === "image" ? "jpg" : "mp4");
  const path = `${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${ext}`;
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) throw new Error("Please sign in again.");
  const base = import.meta.env["VITE_SUPABASE_URL"] as string;
  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${base}/storage/v1/object/media/${path}`);
    xhr.setRequestHeader("Authorization", `Bearer ${session.access_token}`);
    xhr.setRequestHeader("apikey", import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string);
    xhr.setRequestHeader("Content-Type", file.type);
    xhr.setRequestHeader("x-upsert", "false");
    xhr.upload.onprogress = (ev) => { if (ev.lengthComputable) onProgress?.(Math.round((ev.loaded / ev.total) * 100)); };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) { onProgress?.(100); resolve(); }
      else { let m = "Upload failed"; try { m = JSON.parse(xhr.responseText).message || m; } catch { /* ignore */ } reject(new Error(m)); }
    };
    xhr.onerror = () => reject(new Error("Network error during upload."));
    xhr.send(file);
  });
  return `/api/public/media/${path}`;
}

function TableAdmin() {
  const { def } = Route.useRouteContext();
  const qc = useQueryClient();
  const [editing, setEditing] = useState<AnyRow | null>(null);
  const key = ["admin", def.table];
  const { data: rows = [], isLoading } = useQuery({
    queryKey: key,
    queryFn: async () => {
      const { data, error } = await db.from(def.table).select("*").order(def.order ?? "created_at", { ascending: false, nullsFirst: false }).limit(500);
      if (error) throw error;
      return data as AnyRow[];
    },
  });

  async function remove(id: string) {
    if (!confirm("Delete this item permanently?")) return;
    const { error } = await db.from(def.table).delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Deleted");
    qc.invalidateQueries({ queryKey: key });
  }
  async function setStatus(id: string, status: string) {
    await db.from(def.table).update({ status }).eq("id", id);
    qc.invalidateQueries({ queryKey: key });
  }

  if (editing) return <Editor def={def} row={editing} onDone={() => { setEditing(null); qc.invalidateQueries({ queryKey: key }); qc.invalidateQueries(); }} />;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl text-primary">{def.label}</h1>
        {!def.readOnly && <Button onClick={() => setEditing({})}>Add new</Button>}
      </div>
      {def.notice && <p className="mt-4 border-l-4 border-gold bg-gold-soft p-4 text-sm">{def.notice}</p>}
      {isLoading ? <p className="mt-8">Loading…</p> : rows.length === 0 ? <p className="mt-8 text-muted-foreground">Nothing here yet.</p> : def.readOnly ? (
        <div className="mt-8 space-y-4">
          {rows.map((r) => (
            <article key={r.id} className="bg-card p-5 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl text-primary">{r[def.titleField] || "Anonymous"}</h2>
                <span className="text-sm text-muted-foreground">{new Date(r.created_at).toLocaleString()}</span>
              </div>
              <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm md:grid-cols-2">
                {def.fields.filter((f) => f.name !== def.titleField && r[f.name] != null && r[f.name] !== "").map((f) => (
                  <div key={f.name}><dt className="inline font-semibold">{f.label}: </dt><dd className="inline whitespace-pre-line">{String(r[f.name])}</dd></div>
                ))}
              </dl>
              <div className="mt-3 flex gap-2">
                {["new", "contacted", "closed"].map((s) => <Button key={s} size="sm" variant={r.status === s ? "default" : "outline"} onClick={() => setStatus(r.id, s)}>{s}</Button>)}
                <Button size="sm" variant="ghost" onClick={() => remove(r.id)}>Delete</Button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <table className="mt-8 w-full bg-card text-left shadow-soft">
          <thead><tr className="border-b border-border text-sm"><th className="p-3">Title</th><th className="p-3">Status</th><th className="p-3" /></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-border">
                <td className="p-3">{r[def.titleField] || r.caption || "(untitled)"}</td>
                <td className="p-3 text-sm">{r.published ? <span className="text-hope">Published</span> : <span className="text-muted-foreground">Draft</span>}</td>
                <td className="p-3 text-right"><Button size="sm" variant="outline" onClick={() => setEditing(r)}>Edit</Button> <Button size="sm" variant="ghost" onClick={() => remove(r.id)}>Delete</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function Editor({ def, row, onDone }: { def: TableDef; row: AnyRow; onDone: () => void }) {
  const [vals, setVals] = useState<AnyRow>(() => ({ published: true, ...row }));
  const [busy, setBusy] = useState(false);
  const set = (k: string, v: unknown) => setVals((p: AnyRow) => ({ ...p, [k]: v }));

  async function save(e: FormEvent) {
    e.preventDefault();
    const payload: AnyRow = {};
    for (const f of def.fields) {
      let v = vals[f.name];
      if (f.type === "number") v = v === "" || v == null ? null : Number(v);
      else if (f.type === "bool") v = !!v;
      else if (typeof v === "string") v = v.trim() === "" ? null : v.trim();
      if (f.type === "slug" && !v) v = slugify(String(vals[def.titleField] ?? ""));
      if (f.required && (v == null || v === "")) { toast.error(`${f.label} is required`); return; }
      payload[f.name] = v ?? null;
    }
    if (def.table === "photos" && payload.published && (!payload.photo_consent || (payload.guardian_consent_required && !payload.guardian_consent_obtained))) {
      if (!confirm("Consent is not fully confirmed for this photo. Publish anyway?")) return;
    }
    setBusy(true);
    const q = row.id ? db.from(def.table).update(payload).eq("id", row.id) : db.from(def.table).insert(payload);
    const { error } = await q;
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Saved");
    onDone();
  }

  return (
    <form onSubmit={save} className="max-w-3xl space-y-5">
      <div className="flex items-center justify-between"><h1 className="text-3xl text-primary">{row.id ? "Edit" : "New"} — {def.label}</h1><Button type="button" variant="ghost" onClick={onDone}>Cancel</Button></div>
      {def.notice && <p className="border-l-4 border-gold bg-gold-soft p-4 text-sm">{def.notice}</p>}
      <div className="space-y-5 bg-card p-6 shadow-soft">
        {def.fields.map((f) => <FieldInput key={f.name} f={f} value={vals[f.name]} onChange={(v) => set(f.name, v)} />)}
      </div>
      <Button type="submit" size="lg" disabled={busy}>{busy ? "Saving…" : "Save"}</Button>
    </form>
  );
}

function FieldInput({ f, value, onChange }: { f: FieldDef; value: unknown; onChange: (v: unknown) => void }) {
  const rel = RELATION_SOURCES[f.name];
  const { data: relRows = [] } = useQuery({
    queryKey: ["rel", rel?.table],
    enabled: !!rel,
    queryFn: async () => (await db.from(rel!.table).select(`id, ${rel!.label}`).limit(500)).data as AnyRow[],
  });
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [localPreview, setLocalPreview] = useState("");
  const id = `f-${f.name}`;
  const v = (value ?? "") as string;

  if (f.type === "bool") {
    return <label className="flex items-center gap-3"><input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5" />{f.label}</label>;
  }
  let input;
  if (f.type === "textarea") input = <Textarea id={id} value={v} rows={5} onChange={(e) => onChange(e.target.value)} />;
  else if (f.type === "select") {
    const opts = rel ? relRows.map((r) => [r.id, r[rel.label]]) : (f.options ?? []).map((o) => [o, o]);
    input = <select id={id} value={v} onChange={(e) => onChange(e.target.value)} className="h-10 w-full border border-input bg-background px-3"><option value="">—</option>{opts.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>;
  } else if (f.type === "image" || f.type === "video") {
    const isImg = f.type === "image";
    const src = localPreview || v;
    input = (
      <div className="space-y-3 border border-border p-4">
        {src ? (
          <div className="space-y-1">
            <p className="text-sm font-semibold">Preview</p>
            {isImg ? <img src={src} alt="Preview" className="max-h-64 max-w-full object-contain" /> : localPreview ? <video src={localPreview} controls className="max-h-64 w-full" /> : <div className="max-w-md"><VideoEmbed url={v} title="Preview" /></div>}
          </div>
        ) : <p className="text-sm text-muted-foreground">No {isImg ? "photo" : "video"} selected yet.</p>}
        <p className="text-sm font-semibold">Option 1 — upload from your device</p>
        <label htmlFor={id} className={`inline-flex h-10 cursor-pointer items-center bg-primary px-5 font-semibold text-primary-foreground hover:opacity-90 ${uploading ? "pointer-events-none opacity-60" : ""}`}>
          {uploading ? "Uploading…" : `Choose ${isImg ? "photo" : "video"} file`}
        </label>
        <input id={id} type="file" className="sr-only" accept={(isImg ? TYPES : VIDEO_TYPES).join(",")} disabled={uploading} onChange={async (e) => {
          const file = e.target.files?.[0]; e.target.value = ""; if (!file) return;
          const local = URL.createObjectURL(file);
          setLocalPreview(local); setProgress(0); setUploading(true);
          try { onChange(await uploadFile(file, isImg ? "image" : "video", setProgress)); toast.success("Uploaded — check the preview, then click Save"); }
          catch (err) { toast.error((err as Error).message); setLocalPreview(""); }
          setUploading(false);
        }} />
        {uploading && (
          <div className="space-y-1" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-3 w-full overflow-hidden bg-muted"><div className="h-full bg-gold transition-all" style={{ width: `${progress}%` }} /></div>
            <p className="text-sm">{progress}% uploaded</p>
          </div>
        )}
        <p className="text-sm font-semibold">Option 2 — paste a link</p>
        <Input placeholder={isImg ? "https://… image link" : "YouTube, Vimeo or direct video link"} value={v} onChange={(e) => { setLocalPreview(""); onChange(e.target.value); }} />
        {v && <Button type="button" size="sm" variant="ghost" onClick={() => { setLocalPreview(""); onChange(""); }}>Remove</Button>}
      </div>
    );
  } else input = <Input id={id} type={f.type === "date" ? "date" : f.type === "number" ? "number" : f.type === "url" ? "url" : "text"} value={v} onChange={(e) => onChange(e.target.value)} placeholder={f.type === "slug" ? "auto-generated from title if blank" : undefined} />;
  return <div className="space-y-1"><Label htmlFor={id}>{f.label}{f.required && " *"}</Label>{input}</div>;
}
