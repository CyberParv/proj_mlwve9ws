import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { socialAuthSchema } from "@/lib/validators";
import { createToken } from "@/lib/auth";
import { getUserStore } from "@/lib/memory-store";

const normalizeEmail = (email: string) => email.trim().toLowerCase();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = socialAuthSchema.parse(body);

    const store = getUserStore();
    const email = normalizeEmail(
      payload.email ?? `${payload.provider}-${crypto.randomUUID()}@taskflow.io`,
    );

    let user = store.get(email);

    if (!user) {
      user = {
        id: crypto.randomUUID(),
        firstName: payload.name?.split(" ")[0] ?? "TaskFlow",
        lastName: payload.name?.split(" ").slice(1).join(" ") || "User",
        email,
        passwordHash: "social-login",
        createdAt: new Date(),
        provider: payload.provider,
      };
      store.set(email, user);
    }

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
        provider: user.provider,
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
      { error: "Unable to authenticate with social provider" },
      { status: 500 },
    );
  }
}
