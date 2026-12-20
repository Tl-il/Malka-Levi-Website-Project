import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * Returns a Neon HTTP SQL query function if DATABASE_URL is configured,
 * or null during static/build phases when DATABASE_URL is not present.
 */
export function getNeonSql(): NeonQueryFunction<false, false> | null {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    return null;
  }
  return neon(url);
}
