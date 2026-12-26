import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "togethertech-new",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-26",
    compatibilityFlags: ["nodejs_compat"],
    workersDev: true,
    previewUrls: true,
    domains: ["www.togethertechgroups.in", "togethertechgroups.in"],
    observability: {
      enabled: true,
      headSamplingRate: 1,
      logs: {
        enabled: true,
        invocationLogs: true,
      },
      traces: {
        enabled: true,
        headSamplingRate: 0.2,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      VINEXT_KV_CACHE: bindings.kv(),
      DATABASE_URL: bindings.secret(),
      METAMERGED_ACCESS_TOKEN: bindings.secret(),
    },
  }),
});
