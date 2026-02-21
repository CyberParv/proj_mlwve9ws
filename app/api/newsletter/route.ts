import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { newsletterSchema } from "@/lib/validators";
import { getNewsletterStore } from "@/lib/memory-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = newsletterSchema.parse(body);

    const store = getNewsletterStore();
    const normalizedEmail = payload.email.toLowerCase();

    if (store.has(normalizedEmail)) {
      return NextResponse.json(
        { error: "Email already subscribed" },
        { status: 409 },
      );
    }

    store.add(normalizedEmail);

    return NextResponse.json({
      success: true,
      message: "You're subscribed to TaskFlow updates.",
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: "Invalid input", details: error.flatten() },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: "Unable to subscribe" },
      { status: 500 },
    );
  }
}
