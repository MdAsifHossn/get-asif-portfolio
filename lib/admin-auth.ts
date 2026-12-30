import { SignJWT, jwtVerify } from "jose";
import { compare } from "bcryptjs";

export const ADMIN_COOKIE = "portfolio_admin_session";

function secret() {
  const value = process.env.ADMIN_SESSION_SECRET;
  if (!value || value.length < 32) throw new Error("ADMIN_SESSION_SECRET must be at least 32 characters");
  return new TextEncoder().encode(value);
}

export async function verifyCredentials(username: string, password: string) {
  const expectedUser = process.env.ADMIN_USERNAME;
  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (!expectedUser || !hash || username.trim().toLowerCase() !== expectedUser.trim().toLowerCase()) return false;
  // Env files need "\$" for each dollar sign; hosts that read the value as is keep the backslash.
  return compare(password, hash.replace(/\\\$/g, "$"));
}

export async function createAdminToken() {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret());
}

export async function verifyAdminToken(token?: string) {
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload.role === "admin";
  } catch {
    return false;
  }
}
