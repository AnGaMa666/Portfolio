type ContactMessage = { email: string; topic: string; message: string; website: string };
type ContactResult =
  | { status: "accepted" | "invalid" | "unavailable" }
  | { status: "limited"; retryMinutes: number | null };

export function hasAttachment(data: DataTransfer | null): boolean {
  if (!data) return false;
  // During dragover, the browser may advertise files without exposing their contents.
  if (data.files.length || Array.from(data.items).some(item => item.kind === "file" || item.type.startsWith("image/"))) {
    return true;
  }
  const types = data.types.map(type => type.toLowerCase());
  if (types.some(type => type === "files" || type.startsWith("image/"))) return true;
  // Browsers can drag web images as HTML with a URL instead of a File. Ordinary
  // selections with both rich and plain text keep the native text-field behavior.
  return types.includes("text/html") && (types.includes("text/uri-list") || !data.getData("text/plain").trim()) &&
    /<(?:img|picture|svg|object|embed)\b/i.test(data.getData("text/html"));
}

export async function sendContact({ email, topic, message, website }: ContactMessage): Promise<ContactResult> {
  const response = await fetch("https://api.byangama.de/api/v1/public/contact", {
    method: "POST",
    credentials: "omit",
    redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email.trim(), topic, message: message.trim(), website }),
    signal: AbortSignal.timeout(20000),
  });
  if (response.status === 429) {
    const seconds = response.headers.get("Retry-After");
    const retryMinutes = seconds && /^[1-9]\d*$/u.test(seconds) && Number.isSafeInteger(Number(seconds))
      ? Math.ceil(Number(seconds) / 60) : null;
    return { status: "limited", retryMinutes };
  }
  if (response.status === 422) return { status: "invalid" };
  if (response.ok && response.headers.get("content-type")?.includes("application/json") &&
    (await response.json())?.accepted === true) return { status: "accepted" };
  return { status: "unavailable" };
}
