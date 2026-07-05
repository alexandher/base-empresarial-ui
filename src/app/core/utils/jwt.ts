export interface JwtPayload {
  exp?: number;
  [key: string]: unknown;
}

function base64UrlDecode(input: string): string {
  // Base64URL -> Base64
  const base64 = input.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
  return decodeURIComponent(
    Array.from(atob(padded))
      .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
      .join('')
  );
}

export function tryDecodeJwtPayload(token: string): JwtPayload | null {
  const parts = token.split('.');
  if (parts.length < 2) return null;
  try {
    return JSON.parse(base64UrlDecode(parts[1])) as JwtPayload;
  } catch {
    return null;
  }
}

export function isJwtExpired(token: string, nowMs = Date.now()): boolean {
  const payload = tryDecodeJwtPayload(token);
  const expSeconds = payload?.exp;
  if (!expSeconds) return false; // If no exp, treat as non-expiring.
  return nowMs >= expSeconds * 1000;
}

