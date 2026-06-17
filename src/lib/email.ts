import nodemailer from "nodemailer";

export interface EnquiryPayload {
  name: string;
  phone: string;
  email: string;
  destination?: string;
  travelers?: string;
  message?: string;
  source?: string;
}

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendEnquiryEmail(data: EnquiryPayload) {
  const transporter = getTransporter();
  const to = process.env.ENQUIRY_TO ?? process.env.SMTP_USER ?? "info@explorechalo.com";
  const from = process.env.SMTP_FROM ?? process.env.SMTP_USER ?? "info@explorechalo.com";

  const subject = `New Enquiry from ${data.name}${data.source ? ` (${data.source})` : ""}`;
  const html = `
    <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #0b1426; border-bottom: 2px solid #c9a962; padding-bottom: 12px;">
        New Enquiry — Explore Chalo
      </h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr><td style="padding: 8px 0; color: #666; width: 140px;">Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(data.name)}</td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Phone</td><td style="padding: 8px 0;"><a href="tel:${escapeHtml(data.phone)}">${escapeHtml(data.phone)}</a></td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Email</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></td></tr>
        ${data.destination ? `<tr><td style="padding: 8px 0; color: #666;">Destination</td><td style="padding: 8px 0;">${escapeHtml(data.destination)}</td></tr>` : ""}
        ${data.travelers ? `<tr><td style="padding: 8px 0; color: #666;">Travellers</td><td style="padding: 8px 0;">${escapeHtml(data.travelers)}</td></tr>` : ""}
        ${data.source ? `<tr><td style="padding: 8px 0; color: #666;">Source</td><td style="padding: 8px 0;">${escapeHtml(data.source)}</td></tr>` : ""}
      </table>
      ${data.message ? `<div style="margin-top: 24px; padding: 16px; background: #f5f0e8; border-radius: 8px;"><strong>Message:</strong><br/><br/>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</div>` : ""}
      <p style="margin-top: 24px; font-size: 12px; color: #999;">Sent from explorechalo.com enquiry form</p>
    </div>
  `;

  const text = [
    `New Enquiry — Explore Chalo`,
    ``,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    data.destination ? `Destination: ${data.destination}` : "",
    data.travelers ? `Travellers: ${data.travelers}` : "",
    data.source ? `Source: ${data.source}` : "",
    data.message ? `\nMessage:\n${data.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  if (!transporter) {
    console.warn("[enquiry] SMTP not configured — logging enquiry:", text);
    return { ok: true as const, mode: "logged" as const };
  }

  await transporter.sendMail({ from, to, replyTo: data.email, subject, html, text });
  return { ok: true as const, mode: "sent" as const };
}

function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
