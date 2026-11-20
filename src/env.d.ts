/* eslint-disable @typescript-eslint/triple-slash-reference */
/// <reference path="../worker-configuration.d.ts" />
/// <reference path="../.astro/types.d.ts" />

type AppEnv = Cloudflare.Env & {
  PASSWORD_PEPPER: string;
};

type Runtime = import("@astrojs/cloudflare").Runtime<AppEnv>;

declare namespace App {
  interface Locals extends Runtime {
    sessao?: {
      adminId: string;
      adminEmail: string;
      csrfToken: string;
      trocaObrigatoria: boolean;
    };
  }
}
