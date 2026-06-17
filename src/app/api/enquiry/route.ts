import { NextResponse } from "next/server";
import { sendEnquiryEmail, type EnquiryPayload } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<EnquiryPayload>;

    if (!body.name?.trim() || !body.phone?.trim() || !body.email?.trim()) {
      return NextResponse.json(
        { error: "Name, phone, and email are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
    }

    const result = await sendEnquiryEmail({
      name: body.name.trim(),
      phone: body.phone.trim(),
      email: body.email.trim(),
      destination: body.destination?.trim(),
      travelers: body.travelers?.trim(),
      message: body.message?.trim(),
      source: body.source?.trim() ?? "Website",
    });

    return NextResponse.json({
      success: true,
      mode: result.mode,
      message:
        result.mode === "sent"
          ? "Your enquiry has been sent. We'll respond within 24 hours."
          : "Your enquiry has been received. We'll respond within 24 hours.",
    });
  } catch (error) {
    console.error("[api/enquiry]", error);
    return NextResponse.json(
      { error: "Failed to send enquiry. Please call us or try again later." },
      { status: 500 }
    );
  }
}
