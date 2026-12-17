import { NextResponse } from "next/server";

// PLACEHOLDER: where merch-drop emails are stored is still being decided.
// To turn it on with MailerLite (like /api/subscribe), set
// MAILERLITE_MERCH_GROUP_ID in Vercel. Until then this returns 503 and the
// form tells visitors sign-up isn't open yet. Nothing is stored.
const MAILERLITE_API = "https://connect.mailerlite.com/api";

export async function POST(request: Request) {
  const groupId = process.env.MAILERLITE_MERCH_GROUP_ID;
  const apiKey = process.env.MAILERLITE_API_KEY;
  if (!groupId || !apiKey) {
    return NextResponse.json({ error: "Sign-up is not open yet." }, { status: 503 });
  }

  try {
    const { firstName, email } = (await request.json()) as {
      firstName?: string;
      email?: string;
    };
    if (!email || !firstName) {
      return NextResponse.json({ error: "First name and email are required." }, { status: 400 });
    }

    const res = await fetch(`${MAILERLITE_API}/subscribers`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ email, fields: { name: firstName }, groups: [groupId] }),
    });
    if (res.status !== 200 && res.status !== 201) {
      console.error("MailerLite error:", res.status, await res.text());
      return NextResponse.json({ error: "Could not add you to the list." }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Merch signup error:", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
