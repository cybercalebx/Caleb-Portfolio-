import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : "");

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // honeypot: real visitors never fill this field
  if (typeof data.botcheck === "string" && data.botcheck.trim() !== "") {
    return NextResponse.json({ success: true });
  }

  const name = clean(data.name, 120);
  const email = clean(data.email, 200);
  const subject = clean(data.subject, 200) || "New contact message";
  const message = typeof data.message === "string" ? data.message.trim().slice(0, 5000) : "";

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please add your name, a valid email and a message." }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.TO_EMAIL || "andrewcaleb608@gmail.com";

  if (!host || !user || !pass) {
    return NextResponse.json({ error: "The contact form is not configured yet. Please email me directly." }, { status: 503 });
  }

  try {
    const transporter = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
    const info = await transporter.sendMail({
      from: `"Portfolio contact" <${user}>`,
      replyTo: `${name} <${email}>`,
      to,
      subject: `[Website] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><b>Name:</b> ${esc(name)}</p><p><b>Email:</b> ${esc(email)}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    });
    return NextResponse.json({ success: true, messageId: info.messageId });
  } catch (err) {
    // Shows up in Vercel → Logs. EAUTH means Gmail rejected SMTP_USER / SMTP_PASS (use an App Password).
    const e = err as { code?: string; responseCode?: number; message?: string };
    console.error("contact: send failed", e.code, e.responseCode, e.message);
    return NextResponse.json({ error: "The message could not be sent. Please email me directly." }, { status: 502 });
  }
}
