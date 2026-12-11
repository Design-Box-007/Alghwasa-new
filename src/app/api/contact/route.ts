import { NextResponse } from "next/server";
import { Resend } from "resend";

const RECIPIENT_EMAIL = "Sales@ghwasa.com";

interface ContactPayload {
  fullName?: string;
  companyName?: string;
  email?: string;
  phone?: string;
  category?: string;
  subCategory?: string;
  requirement?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const fullName = body.fullName?.trim() || "";
    const companyName = body.companyName?.trim() || "";
    const email = body.email?.trim() || "";
    const phone = body.phone?.trim() || "";
    const category = body.category?.trim() || "";
    const subCategory = body.subCategory?.trim() || "";
    const requirement = body.requirement?.trim() || "";

    if (!fullName || !companyName || !email || !phone || !category || !subCategory || !requirement) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email service is not configured (missing RESEND_API_KEY)." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const fromAddress = process.env.RESEND_FROM_EMAIL || "Al Ghwasa Website <onboarding@resend.dev>";

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [RECIPIENT_EMAIL],
      replyTo: email,
      subject: `New Quote Request: ${category} - ${subCategory} (${companyName})`,
      text: [
        "New Quote Request from Al Ghwasa Website",
        "----------------------------------------",
        `Full Name: ${fullName}`,
        `Company Name: ${companyName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Category: ${category}`,
        `Sub Category: ${subCategory}`,
        `Requirement: ${requirement}`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color: #0F2E53; max-width: 640px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
          <h2 style="margin: 0 0 16px; color: #0F2E53;">New Quote Request</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; font-weight: bold; width: 160px;">Full Name:</td><td style="padding: 8px 0;">${escapeHtml(fullName)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Company Name:</td><td style="padding: 8px 0;">${escapeHtml(companyName)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Phone:</td><td style="padding: 8px 0;">${escapeHtml(phone)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Category:</td><td style="padding: 8px 0;">${escapeHtml(category)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Sub Category:</td><td style="padding: 8px 0;">${escapeHtml(subCategory)}</td></tr>
          </table>
          <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #e2e8f0;">
            <p style="margin: 0 0 6px; font-weight: bold; font-size: 14px;">Product Details / Requirement:</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(requirement)}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        { error: error.message || "Failed to send email via Resend." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    console.error("Contact form submission error:", err);
    return NextResponse.json(
      { error: "Unable to process your request right now. Please try again." },
      { status: 500 }
    );
  }
}
