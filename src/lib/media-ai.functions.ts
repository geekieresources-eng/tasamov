import { createServerFn } from "@tanstack/react-start";
import { getRequest, setResponseStatus } from "@tanstack/react-start/server";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { canGenerateMedia } from "./media-ai";
import { z } from "zod";

const input = z.object({ kind: z.enum(["image", "video"]), images: z.array(z.string()).min(1).max(5) });

export const generateMediaDraft = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) => input.parse(data))
  .handler(async ({ data, context }) => {
    const { data: roles, error } = await context.supabase.from("user_roles").select("role").eq("user_id", context.userId);
    if (error || !canGenerateMedia(roles ?? [])) {
      setResponseStatus(403);
      return { draft: null, error: "Only administrators can generate AI captions." };
    }
    if (data.images.some((image) => !/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(image)) || data.images.join("").length > 15_000_000) {
      return { draft: null, error: "Please provide a valid photo or sampled video frames." };
    }
    const key = process.env["LOVABLE_API_KEY"];
    if (!key) return { draft: null, error: "AI captions are not configured yet." };
    const { data: settings } = await context.supabase.from("site_settings").select("data").eq("id", 1).maybeSingle();
    const settingsData = settings?.data as Record<string, unknown> | null;
    if (settingsData?.["ai_media_denial"]) return { draft: null, error: String(settingsData["ai_media_denial"]) };
    const { describeMedia } = await import("./media-ai.server");
    const result = await describeMedia(data, key, getRequest());
    if (result.denied) {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      await supabaseAdmin.from("site_settings").update({ data: { ...settingsData, ai_media_denial: result.error } }).eq("id", 1);
    }
    if (result.status) setResponseStatus(result.status);
    return { draft: result.draft, error: result.error };
  });