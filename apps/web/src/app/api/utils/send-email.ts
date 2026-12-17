// Added 10 Dec 2026 (self-host move): this helper was missing from the Anything export.
// Sends through Resend's HTTP API with RESEND_API_KEY. Never throws: logs and returns { error }.
type SendEmailInput = { to: string | string[]; subject: string; html?: string; text?: string; from?: string; replyTo?: string };
export async function sendEmail({ to, subject, html, text, from, replyTo }: SendEmailInput) {
  const key = process.env.RESEND_API_KEY;
  if (!key) { console.error("sendEmail: RESEND_API_KEY not set"); return { error: "not configured" }; }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({ from: from || "ClassiFind <noreply@classifind.online>", to: Array.isArray(to) ? to : [to], subject, html, text, reply_to: replyTo }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { console.error("sendEmail failed", res.status, data?.message); return { error: data?.message || res.status }; }
    return { id: data?.id };
  } catch (e) { console.error("sendEmail error", e); return { error: String(e) }; }
}
export default sendEmail;
