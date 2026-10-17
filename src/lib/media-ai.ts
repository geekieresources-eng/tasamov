export type MediaDraft = { title: string; description: string; caption: string };

export function canGenerateMedia(roles: { role: string }[]) {
  return roles.some((r) => r.role === "admin");
}

export function mediaDraftFields(kind: "image" | "video", draft: MediaDraft) {
  return kind === "image"
    ? { title: draft.title, alt_text: draft.description, caption: draft.caption }
    : { title: draft.title, description: `${draft.description}\n\n${draft.caption}` };
}

export async function sampleMedia(file: File): Promise<string[]> {
  if (file.type.startsWith("image/")) {
    return [await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Could not read photo."));
      reader.onerror = () => reject(new Error("Could not read photo."));
      reader.readAsDataURL(file);
    })];
  }
  const url = URL.createObjectURL(file);
  const video = document.createElement("video");
  video.muted = true;
  video.preload = "auto";
  try {
    await new Promise<void>((resolve, reject) => {
      video.onloadeddata = () => resolve();
      video.onerror = () => reject(new Error("This video cannot be previewed. Use MP4 or WebM for AI descriptions."));
      video.src = url;
    });
    if (!Number.isFinite(video.duration) || video.duration <= 0) throw new Error("Cannot read the video duration.");
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, 1024 / Math.max(video.videoWidth, video.videoHeight));
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Video sampling is unavailable.");
    const frames: string[] = [];
    for (const fraction of [0.05, 0.25, 0.5, 0.75, 0.95]) {
      await new Promise<void>((resolve, reject) => {
        video.onseeked = () => resolve();
        video.onerror = () => reject(new Error("Could not read video frames."));
        video.currentTime = video.duration * fraction;
      });
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      frames.push(canvas.toDataURL("image/jpeg", 0.8));
    }
    return frames;
  } finally {
    video.removeAttribute("src");
    video.load();
    URL.revokeObjectURL(url);
  }
}