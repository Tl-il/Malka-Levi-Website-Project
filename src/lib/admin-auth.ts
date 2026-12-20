import { getEnvVar } from "./env";

export const ADMIN_SESSION_COOKIE = "ml_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

interface SessionPayload {
  email: string;
  exp: number;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) {
    diff |= ab[i] ^ bb[i];
  }
  return diff === 0;
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function getMissingAdminEnvVars(): Promise<string[]> {
  const missing: string[] = [];
  if (!(await getEnvVar("ADMIN_EMAIL"))?.trim()) missing.push("ADMIN_EMAIL");
  if (!(await getEnvVar("ADMIN_PASSWORD"))?.trim()) missing.push("ADMIN_PASSWORD");
  if (!(await getEnvVar("SESSION_SECRET"))?.trim()) missing.push("SESSION_SECRET");
  return missing;
}

export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const expectedEmail = (await getEnvVar("ADMIN_EMAIL"))?.trim().toLowerCase();
  const expectedPassword = (await getEnvVar("ADMIN_PASSWORD"))?.trim();
  if (!expectedEmail || !expectedPassword) return false;

  const emailMatch = timingSafeEqualStr(email.trim().toLowerCase(), expectedEmail);
  const passMatch = timingSafeEqualStr(password.trim(), expectedPassword);
  return emailMatch && passMatch;
}

export async function signAdminSession(email: string): Promise<string | null> {
  const secret = (await getEnvVar("SESSION_SECRET"))?.trim();
  if (!secret) return null;

  const payload: SessionPayload = {
    email: email.trim().toLowerCase(),
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadB64 = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const key = await getHmacKey(secret);
  const sigBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payloadB64)
  );
  const sigB64 = toBase64Url(new Uint8Array(sigBuffer));
  return `${payloadB64}.${sigB64}`;
}

export async function verifyAdminSession(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  const secret = (await getEnvVar("SESSION_SECRET"))?.trim();
  if (!secret) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  try {
    const key = await getHmacKey(secret);
    const sigBytes = fromBase64Url(sigB64);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      sigBytes.buffer as ArrayBuffer,
      new TextEncoder().encode(payloadB64)
    );
    if (!valid) return null;

    const payloadJson = new TextDecoder().decode(fromBase64Url(payloadB64));
    const payload = JSON.parse(payloadJson) as SessionPayload;
    if (!payload.email || !payload.exp) return null;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;

    const expectedEmail = (await getEnvVar("ADMIN_EMAIL"))?.trim().toLowerCase();
    if (expectedEmail && payload.email.toLowerCase() !== expectedEmail) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}
