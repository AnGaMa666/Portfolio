type ContactMessage = { email: string; topic: string; message: string; website: string };
type ContactResult = "accepted" | "limited" | "invalid" | "unavailable";

export async function sendContact({ email, topic, message, website }: ContactMessage): Promise<ContactResult> {
  const response = await fetch("https://api.byangama.de/api/v1/public/contact", {
    method: "POST",
    credentials: "omit",
    redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email.trim(), topic, message: message.trim(), website }),
    signal: AbortSignal.timeout(20000),
  });
  if (response.status === 429) return "limited";
  if (response.status === 422) return "invalid";
  if (response.ok && response.headers.get("content-type")?.includes("application/json") &&
    (await response.json())?.accepted === true) return "accepted";
  return "unavailable";
}
