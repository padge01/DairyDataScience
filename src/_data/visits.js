// This public URL is supplied only by the production builder. Local builds stay offline.
import { existsSync, readFileSync } from "node:fs";
import { parseEnv } from "node:util";

export default function () {
  const config = new URL("../../.env.visits", import.meta.url);
  const endpoint = process.env.PLAUSIBLE_EVENT_URL ||
    (existsSync(config) && parseEnv(readFileSync(config, "utf8")).PLAUSIBLE_EVENT_URL);
  if (!endpoint) return null;
  const url = new URL(endpoint);
  if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
    throw new Error("Expected a public HTTPS event URL");
  }
  return url.href;
}
