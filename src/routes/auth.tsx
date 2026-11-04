import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/site";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Admin sign in — TASAMOV" }, { name: "robots", content: "noindex" }] }),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email")), password = String(fd.get("password"));
    setBusy(true);
    const { error } = mode === "in"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin` } });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    if (mode === "up") { toast.success("Check your email to confirm your account."); return; }
    navigate({ to: "/admin" });
  }
  async function google() {
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin + "/admin" });
    if (r.error) toast.error("Google sign-in failed");
    else if (!r.redirected) navigate({ to: "/admin" });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory px-4 py-8">
      <div className="w-full max-w-md bg-card p-6 shadow-soft sm:p-10">
        <Logo size="md" />
        <h1 className="mt-6 text-2xl text-primary sm:mt-8 sm:text-3xl">{mode === "in" ? "Admin sign in" : "Create account"}</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <Input name="email" type="email" required placeholder="Email" aria-label="Email" className="h-12" />
          <Input name="password" type="password" required minLength={8} placeholder="Password" aria-label="Password" className="h-12" />
          <Button type="submit" size="lg" className="w-full" disabled={busy}>{mode === "in" ? "Sign in" : "Sign up"}</Button>
        </form>
        <Button variant="outline" size="lg" className="mt-3 w-full" onClick={google}>Continue with Google</Button>
        <button onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-6 text-sm underline">
          {mode === "in" ? "Need an account? Sign up" : "Have an account? Sign in"}
        </button>
        <p className="mt-4 text-xs text-muted-foreground">Only accounts granted admin or editor access can manage content.</p>
      </div>
    </div>
  );
}
