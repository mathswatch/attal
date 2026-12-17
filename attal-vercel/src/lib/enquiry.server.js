/**
 * Emails a new website enquiry to the practice inbox using Resend.
 * Env vars (set in Vercel):
 *   RESEND_API_KEY        required
 *   CONTACT_INBOX_EMAIL   required, where enquiries are delivered
 *   CONTACT_FROM_EMAIL    optional, e.g. "Attal Accountants <enquiries@yourdomain.co.uk>"
 *                         (defaults to Resend's onboarding sender, which only delivers to your own Resend account email)
 * Returns true when Resend accepted the email.
 */
export async function sendEnquiryNotification(enquiry) {
  const apiKey = process.env.RESEND_API_KEY;
  const inbox = process.env.CONTACT_INBOX_EMAIL;
  if (!apiKey || !inbox) return false;

  const text = [
    "New enquiry from the Attal Accountants website",
    "",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || "Not provided"}`,
    `Service: ${enquiry.service || "Not specified"}`,
    "",
    "Message:",
    enquiry.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Attal Accountants <onboarding@resend.dev>",
        to: [inbox],
        reply_to: enquiry.email,
        subject: `New website enquiry from ${enquiry.name}`,
        text,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
