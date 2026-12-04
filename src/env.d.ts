/* eslint-disable @typescript-eslint/triple-slash-reference */
/// <reference path="../worker-configuration.d.ts" />
/// <reference path="../.astro/types.d.ts" />

type AppEnv = Cloudflare.Env & {
  ACCESS_TEAM_DOMAIN?: string;
  ACCESS_AUD?: string;
  ACCESS_DEV_BYPASS_EMAIL?: string;
};

type Runtime = import("@astrojs/cloudflare").Runtime<AppEnv>;

declare namespace App {
  interface Locals extends Runtime {
    admin?: { id: string; email: string; nome: string };
    csrf?: string;
  }
}
