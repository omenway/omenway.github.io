import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
    compatibilityDate: "2026-07-20",
    devtools: { enabled: true },

    modules: ["@nuxt/fonts"],

    css: ["~/assets/css/theme.css"],

    vite: {
        plugins: [tailwindcss()],
    },

    app: {
        head: {
            htmlAttrs: { lang: "en" },
            link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
        },
    },

    nitro: {
        prerender: {
            crawlLinks: true,
            routes: ["/"],
        },
    },
});
