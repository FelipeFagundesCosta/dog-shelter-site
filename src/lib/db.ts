import type { D1Database } from "@cloudflare/workers-types";

export function getEnv(locals: App.Locals): AppEnv {
  return locals.runtime.env as AppEnv;
}

export function getDb(locals: App.Locals): D1Database {
  return getEnv(locals).DB;
}

export function agoraIso(): string {
  return new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
}
