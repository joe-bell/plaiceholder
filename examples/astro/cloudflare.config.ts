// Deployed from this directory with `npx cf@1.1.0 deploy ./dist`. `cf` isn't a
// dependency of this repo, so this is a plain object rather than
// `defineConfig` from "cf/config".
export default {
  worker: {
    name: "plaiceholder-with-astro",
    compatibilityDate: "2026-09-27",
    domains: ["with-astro.plaiceholder.co"],
    workersDev: false,
    previewUrls: true,
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
};
