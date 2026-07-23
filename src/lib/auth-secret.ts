const DEV_ONLY_SECRET = "insecure-dev-only-secret-do-not-use-in-production";

function resolveSecret(): string {
  const value = process.env.AUTH_SECRET?.trim();
  if (value && value.length >= 16) {
    return value;
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "AUTH_SECRET environment variable must be set to a random string of at least 16 characters in production. Generate one with: openssl rand -base64 32"
    );
  }

  console.warn(
    "[auth] AUTH_SECRET is not set (or too short) — using an insecure development-only secret. Set AUTH_SECRET before deploying."
  );
  return DEV_ONLY_SECRET;
}

export const COOKIE_NAME = "ma_admin_session";
export const AUTH_SECRET = new TextEncoder().encode(resolveSecret());
