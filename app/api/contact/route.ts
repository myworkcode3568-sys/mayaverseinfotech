import { NextResponse } from "next/server";

type Payload = {
  fullName?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  website?: string;
  service?: string;
  budget?: string;
  details?: string;
  companyWebsite?: string; // honeypot
  // legacy fields
  name?: string;
  message?: string;
};

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Payload | null;
  if (!body) {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept bots.
  if (body.companyWebsite && body.companyWebsite.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const fullName = (body.fullName || body.name || "").trim();
  const businessName = (body.businessName || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const website = (body.website || "").trim();
  const service = (body.service || "").trim();
  const budget = (body.budget || "").trim();
  const details = (body.details || body.message || "").trim();

  if (fullName.length < 2) return NextResponse.json({ ok: false, error: "Please provide your full name." }, { status: 400 });
  if (!isEmail(email)) return NextResponse.json({ ok: false, error: "Please provide a valid email address." }, { status: 400 });
  if (phone.length < 8) return NextResponse.json({ ok: false, error: "Please provide a valid phone number." }, { status: 400 });
  if (!service) return NextResponse.json({ ok: false, error: "Please select a service." }, { status: 400 });
  if (details.length < 15) return NextResponse.json({ ok: false, error: "Please add a few project details." }, { status: 400 });

  const payload = {
    fullName,
    businessName,
    email,
    phone,
    website,
    service,
    budget,
    details,
    receivedAt: new Date().toISOString(),
  };

  // Email delivery via Web3Forms when WEB3FORMS_ACCESS_KEY is configured.
  // The key stays server-side in .env.local / hosting env vars (never in source).
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (web3Key) {
    try {
      const formData = new FormData();
      formData.append("access_key", web3Key);
      formData.append("name", fullName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("subject", `New enquiry from ${fullName} - ${service} | MayaVerse Infotech`);
      if (businessName) formData.append("business_name", businessName);
      if (website) formData.append("website", website);
      formData.append("service", service);
      if (budget) formData.append("budget", budget);
      formData.append(
        "message",
        [
          details,
          "",
          `Name: ${fullName}`,
          businessName ? `Business: ${businessName}` : "",
          `Email: ${email}`,
          `Phone: ${phone}`,
          website ? `Website: ${website}` : "",
          `Service: ${service}`,
          budget ? `Budget: ${budget}` : "",
        ]
          .filter(Boolean)
          .join("\n")
      );

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        console.error("Web3Forms submit failed", res.status, data?.message);
        return NextResponse.json({ ok: false, error: "Could not submit right now. Please email us directly." }, { status: 502 });
      }
    } catch (err) {
      console.error("Web3Forms submit error", err);
      return NextResponse.json({ ok: false, error: "Could not submit right now. Please email us directly." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  }

  // Fallback: forward to a CRM/email service via env-configured webhook.
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        console.error("Contact webhook failed", res.status);
        return NextResponse.json({ ok: false, error: "Could not submit right now. Please email us directly." }, { status: 502 });
      }
    } catch (err) {
      console.error("Contact webhook error", err);
      return NextResponse.json({ ok: false, error: "Could not submit right now. Please email us directly." }, { status: 502 });
    }
  } else {
    console.log("New contact enquiry", payload);
  }

  return NextResponse.json({ ok: true });
}
