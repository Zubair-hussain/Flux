import type { AppMode } from "@/components/flux-app";

/** local: own computer · command: website builds a CLI command · remote: website downloads through a Flux server. */
export function appMode(): { mode: AppMode; apiBase: string } {
  const apiBase = (process.env.NEXT_PUBLIC_FLUX_API || "").replace(/\/$/, "");
  if (process.env.FLUX_HOSTED === "true" || process.env.FLUX_ROUTER === "true")
    return { mode: "remote", apiBase: "" };
  if (process.env.FLUX_PUBLIC_SITE === "true")
    return apiBase
      ? { mode: "remote", apiBase }
      : { mode: "command", apiBase: "" };
  return { mode: "local", apiBase: "" };
}
