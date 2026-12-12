import { NextResponse } from "next/server";

/**
 * Receives inquiries from the form and forwards them as JSON to INQUIRY_ENDPOINT
 * (a Formspree / Make / Zapier / email-service webhook set in Vercel env vars).
 * Without INQUIRY_ENDPOINT the inquiry is only logged on the server: set it before launch.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const pick = (k: string, max = 2000) => String(body[k] ?? "").trim().slice(0, max);
  const inquiry = {
    firstName: pick("firstName", 100),
    lastName: pick("lastName", 100),
    email: pick("email", 200),
    company: pick("company", 200),
    phone: pick("phone", 60),
    eventType: pick("eventType", 60),
    vision: pick("vision", 4000),
    source: "junglepalacebali redesign",
    receivedAt: new Date().toISOString(),
  };

  if (!inquiry.firstName || !/^\S+@\S+\.\S+$/.test(inquiry.email) || !inquiry.vision) {
    return NextResponse.json({ ok: false, error: "Please fill in your first name, a valid email and your vision." }, { status: 422 });
  }

  const endpoint = process.env.INQUIRY_ENDPOINT;
  if (!endpoint) {
    console.warn("[inquire] INQUIRY_ENDPOINT is not set; inquiry not forwarded:", inquiry.email);
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(inquiry),
    });
    if (!res.ok) throw new Error(`Endpoint responded ${res.status}`);
    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[inquire] forwarding failed:", err);
    return NextResponse.json({ ok: false, error: "We couldn't send your inquiry just now. Please try again in a minute." }, { status: 502 });
  }
}
