import { getCloudflareContext } from "@opennextjs/cloudflare";

export function readEnv(name: string): string | undefined {
    let value: string | undefined;
    try {
        const env = getCloudflareContext().env as unknown as Record<string, string | undefined>;
        value = env[name];
    } catch {
        value = undefined;
    }
    return (value ?? process.env[name])?.trim() || undefined;
}