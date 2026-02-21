import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { signupSchema } from "@/lib/validators";
import { createToken, hashPassword } from "@/lib/auth";
import { getUserStore } from "@/lib/memory-store";

const normalizeEmail = (email: string) => email.trim().toLowerCase();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = signupSchema.parse(body);

    const store = getUserStore();
    const email = normalizeEmail(payload.email);

    if (store.has(email)) {
      return NextResponse.json(
        { error: "Account already exists" },
        { status: 409 },
      );
    }

    const passwordHash = hashPassword(payload.password);
    const user = {
      id: crypto.randomUUID(),
      firstName: payload.firstName,
      lastName: payload.lastName,
      email,
      passwordHash,
      createdAt: new Date(),
      provider: "credentials" as const,
    };

    store.set(email, user);

    const token = await createToken({
      sub: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      provider: user.provider,
    });

    return NextResponse.json({
      success: true,
      token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: "Invalid input", details: error.flatten() },
        { status: 400 },
      );
    }
    return NextResponse.json(
      { error: "Unable to create account" },
      { status: 500 },
    );
  }
}
