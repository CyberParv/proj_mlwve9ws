import { SignJWT, jwtVerify } from "jose";
import { randomBytes, scryptSync, timingSafeEqual } from "crypto";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_ISSUER = "taskflow";

if (!JWT_SECRET) {
  throw new Error("Missing JWT_SECRET environment variable");
}

const secretKey = new TextEncoder().encode(JWT_SECRET);

export type AuthTokenPayload = {
  sub: string;
  email: string;
  firstName: string;
  lastName: string;
  provider: "credentials" | "github" | "google";
};

export const createToken = async (payload: AuthTokenPayload) => {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(JWT_ISSUER)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secretKey);
};

export const verifyToken = async (token: string) => {
  const { payload } = await jwtVerify(token, secretKey, {
    issuer: JWT_ISSUER,
  });
  return payload as AuthTokenPayload;
};

const SALT_LENGTH = 16;

export const hashPassword = (password: string) => {
  const salt = randomBytes(SALT_LENGTH).toString("hex");
  const derivedKey = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derivedKey}`;
};

export const verifyPassword = (password: string, storedHash: string) => {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) {
    return false;
  }
  const derivedKey = scryptSync(password, salt, 64);
  const storedKey = Buffer.from(key, "hex");
  if (storedKey.length !== derivedKey.length) {
    return false;
  }
  return timingSafeEqual(storedKey, derivedKey);
};
