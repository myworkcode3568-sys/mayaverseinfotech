import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));

  // Replace this with your email/CRM integration when deploying.
  console.log("New contact enquiry", body);

  return NextResponse.json({ ok: true });
}
