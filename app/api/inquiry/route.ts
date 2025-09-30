import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(5).optional().or(z.literal("")),
  dates: z.string().optional().or(z.literal("")),
  guests: z.string().optional().or(z.literal("")),
  message: z.string().min(5)
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const data = schema.parse(json);

    // Optional email via SMTP if env is present
    const host = process.env.EMAIL_HOST;
    const port = Number(process.env.EMAIL_PORT || "0");
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;
    const to = process.env.EMAIL_TO;

    if (host && port && user && pass && to) {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.createTransport({
        host, port, auth: { user, pass }, secure: port === 465
      });
      await transporter.sendMail({
        from: `"Azure Cove" <${user}>`,
        to,
        subject: "New Inquiry",
        text: JSON.stringify(data, null, 2)
      });
    } else {
      console.log("[INQUIRY]", data); // fallback logging
    }

    return NextResponse.json({ status: "ok", data }, { status: 200 });
  } catch (e: any) {
    const msg = e?.issues?.[0]?.message || e?.message || "Invalid request";
    return NextResponse.json({ status: "error", errors: [msg] }, { status: 400 });
  }
}
