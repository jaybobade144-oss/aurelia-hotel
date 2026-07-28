// Lightweight client-side JWT helper for demo auth token creation & signature verification

const JWT_SECRET = "aurelia_hotel_jwt_secret_key_2026";

function base64UrlEncode(str) {
  return btoa(str)
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function base64UrlDecode(str) {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) {
    base64 += "=";
  }
  return atob(base64);
}

/**
 * Creates a JWT token containing payload claims: sub (email/id), role, iat, exp
 */
export function generateToken(payload, expiresInMs = 24 * 60 * 60 * 1000) {
  const header = { alg: "HS256", typ: "JWT" };
  const now = Date.now();
  const claims = {
    ...payload,
    iss: "aurelia-hotel-auth",
    iat: now,
    exp: now + expiresInMs,
  };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(claims));
  const signature = base64UrlEncode(`${encodedHeader}.${encodedPayload}.${JWT_SECRET}`);

  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

/**
 * Verifies a JWT token structure, expiration, and payload claims.
 * Returns decoded payload if valid, null if expired or invalid.
 */
export function verifyToken(token) {
  if (!token || typeof token !== "string") return null;

  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    const [encodedHeader, encodedPayload, signature] = parts;
    const expectedSignature = base64UrlEncode(`${encodedHeader}.${encodedPayload}.${JWT_SECRET}`);

    if (signature !== expectedSignature) {
      console.warn("Invalid JWT signature");
      return null;
    }

    const payload = JSON.parse(base64UrlDecode(encodedPayload));
    if (payload.exp && Date.now() > payload.exp) {
      console.warn("JWT token has expired");
      return null;
    }

    return payload;
  } catch (error) {
    console.error("JWT verification failed", error);
    return null;
  }
}
