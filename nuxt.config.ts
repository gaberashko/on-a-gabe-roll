// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2025-07-15",
    devtools: { enabled: true },
    sourcemap: { server: true, client: true },
    vite: { optimizeDeps: { exclude: ["recipe-data-scraper"] } },
    modules: ["@nuxtjs/tailwindcss"],
    typescript: { tsConfig: { compilerOptions: { types: ["jest"], esModuleInterop: true } } },
});
