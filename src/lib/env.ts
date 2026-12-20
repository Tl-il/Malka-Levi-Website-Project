import { getCloudflareContext } from "@opennextjs/cloudflare";

/**
 * Reads an environment variable from process.env or Cloudflare Workers context.env.
 */
export async function getEnvVar(name: string): Promise<string | undefined> {
  const fromProcess = process.env[name];
  if (fromProcess !== undefined && fromProcess !== "") {
    return fromProcess;
  }
  try {
    const ctx = await getCloudflareContext({ async: true });
    const envRecord = ctx.env as unknown as Record<string, unknown>;
    const val = envRecord?.[name];
    if (typeof val === "string" && val !== "") {
      return val;
    }
  } catch {
    // Not running inside Cloudflare Workers request context (e.g. build time)
  }
  return undefined;
}
