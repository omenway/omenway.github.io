export const site = {
    name: "Marwan Shbeeb",
    fullName: "Marwan Ahmed Mohamed Shbeeb",
    role: "Live Broadcast & Event Production",
    disciplines:
        "Producing · Screen Direction & Vision Mixing · Observing & Replay · Graphics & Technical Operations",
    tagline: "Realtime broadcast graphics and production web applications.",
    location: "Giza, Egypt",
    email: "amarawan56@gmail.com",
    /** Served from public/cv/. The PDF itself is supplied by hand, not built. */
    cvPath: "/cv/Marwan_Ahmed_Shbeeb.pdf",
    /**
     * Absolute origin. Social scrapers (LinkedIn, WhatsApp, Slack) will not
     * resolve a relative og:image, so the full URL has to be built from this.
     */
    url: "https://omenway.github.io",
    links: {
        linkedin: "https://www.linkedin.com/in/marwan-shbeeb-40a435170/",
        github: "https://github.com/omenway",
    },
    nav: [
        { to: "/projects", label: "Work" },
        { to: "/about", label: "About" },
        { to: "/contact", label: "Contact" },
    ],
    skills: [
        {
            label: "Broadcast",
            items: [
                "vMix (show builds, replay, scripting, API)",
                "Blackmagic ATEM",
                "DeckLink",
                "NDI",
                "SRT",
                "CasparCG",
                "Caster comms",
            ],
        },
        {
            label: "Development",
            items: [
                "TypeScript",
                "Vue 3",
                "Nuxt",
                "GSAP",
                "Three.js",
                "Socket.IO",
                "HTML/CSS broadcast graphics",
            ],
        },
    ],
    /**
     * `height` is the rendered height in px, set per logo rather than shared.
     *
     * These marks range from 1:1 (EA) to 7.5:1 (Tencent). At one fixed height a
     * wide wordmark covers seven times the area of a square mark and visually
     * shouts over it. Heights are tuned so each logo occupies roughly the same
     * area — wider marks get shorter — which is what makes a mixed logo wall
     * read as evenly weighted.
     */
    brands: [
        { name: "Samsung", logo: "/images/brands/samsung.webp", height: 26 },
        { name: "Riot Games", logo: "/images/brands/riot-games.webp", height: 34 },
        { name: "Red Bull", logo: "/images/brands/redbull.webp", height: 44 },
        { name: "EA", logo: "/images/brands/ea.webp", height: 46 },
        { name: "Tencent", logo: "/images/brands/tencent.webp", height: 24 },
        { name: "Watch It", logo: "/images/brands/watchit.webp", height: 42 },
    ],
} as const;
