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
            // Runs synchronously in <head> before first paint, so the correct
            // theme is applied before anything renders — no flash of light mode
            // for a returning dark-mode visitor. The site is statically
            // generated with no knowledge of the visitor, so this has to happen
            // on the client, and it has to happen before the body paints.
            script: [
                {
                    innerHTML:
                        "(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();",
                },
            ],
        },
    },

    nitro: {
        prerender: {
            crawlLinks: true,
            // "/404" renders app/error.vue to .output/public/404/index.html.
            // It cannot be prerendered directly to "/404.html": Nuxt writes its
            // own empty SPA fallback over that filename at the end of the build.
            // scripts/fix-404.mjs copies the real page into place afterwards.
            routes: ["/", "/404"],
            failOnError: false,
        },
    },
});
