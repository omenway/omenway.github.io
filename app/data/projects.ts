import type { CategoryFilter, Project } from "#shared/types/project";

export const categoryFilters: CategoryFilter[] = [
    { value: "all", label: "All" },
    { value: "web-platform", label: "Web Platform" },
    { value: "broadcast", label: "Broadcast" },
    { value: "interactive", label: "Interactive" },
];

export const projects: Project[] = [
    {
        slug: "fwz-esports-platform",
        title: "FWZ Esports Platform",
        year: 2026,
        kicker: "Web Platform · Ticketing & Commerce",
        categories: ["web-platform"],
        description:
            "Ticketing and event platform for ESS, Egypt's major esports event, now in its 6th edition. Built the refund request flow, prize redemption, and on-site activations, then went back through the app to cut redundant network traffic — duplicate calls, over-eager refetching, and an error path that was retrying itself into a loop.",
        systemFocus:
            "Dependable ticketing and refund transactions on event day, in a bilingual EN/AR interface with full RTL support.",
        stack: [
            "Nuxt 4",
            "Vue 3",
            "TypeScript",
            "Pinia",
            "Tailwind 4",
            "Axios",
            "Socket.IO",
            "i18n (EN/AR RTL)",
        ],
        link: { href: "https://fwzesports.com/", label: "Visit site" },
        image: {
            src: "/images/projects/fwzesports.webp",
            width: 1200,
            height: 750,
            alt: "FWZ Esports Platform homepage showing the ESS event hero, prize pool and ticket countdown",
        },
        featured: true,
    },
    {
        slug: "valorant-broadcast-hud",
        title: "Valorant Broadcast HUD",
        year: 2025,
        kicker: "Broadcast · Realtime Graphics",
        categories: ["broadcast"],
        description:
            "Real-time Valorant HUD and control dashboard for live tournament broadcast. Built the overlay layer in HTML, CSS and JavaScript with GSAP animation, fed by a live game-state pipeline and composited over the program feed through CasparCG. Ran on air for the Red Bull Home Ground 2025 final.",
        systemFocus:
            "Low-latency game state on screen, and graphics that stay stable across a full live show.",
        stack: [
            "HTML",
            "CSS",
            "JavaScript",
            "GSAP",
            "Unreal Engine",
            "CasparCG",
            "NDI",
            "SDI",
        ],
        link: {
            href: "https://www.youtube.com/watch?v=ZxQeYySgf-8&t=10420s",
            label: "Watch on air",
        },
        image: {
            src: "/images/projects/valorant-hud.webp",
            width: 1200,
            height: 675,
            alt: "Valorant broadcast overlay showing round score, both team rosters with economy and weapons, and the minimap during a live match",
        },
        featured: true,
    },
    {
        slug: "league-of-legends-broadcast-hud",
        title: "League of Legends Broadcast HUD",
        year: 2025,
        kicker: "Broadcast · Realtime Graphics",
        categories: ["broadcast"],
        description:
            "Real-time League of Legends HUD and dashboard for live broadcast. Same overlay pipeline as the Valorant HUD, rebuilt around a much denser data model: ten champion builds, per-player gold and KDA, objective and Baron timers, all readable at once. Ran on the main stage screen at ESS25.",
        systemFocus:
            "Presenting a high-density live data set legibly at stage-screen scale.",
        stack: [
            "HTML",
            "CSS",
            "JavaScript",
            "GSAP",
            "Unreal Engine",
            "CasparCG",
            "NDI",
            "SDI",
        ],
        link: {
            href: "https://youtu.be/shughOn_wyk?t=27347",
            label: "Watch on air",
        },
        image: {
            src: "/images/projects/lol-hud.webp",
            width: 1200,
            height: 675,
            alt: "League of Legends broadcast overlay showing both team compositions with item builds, gold and KDA, plus objective timers",
        },
        featured: true,
    },
    {
        slug: "arena",
        title: "Arena",
        year: 2026,
        kicker: "On-ground Event Companion · Realtime",
        categories: ["web-platform"],
        description:
            "FWZ's go-to on-ground companion for four years of live events, retired in 2026. Players checked in by QR scan, joined game queues from their phone, and competed on a live leaderboard driven over WebSockets. Unity WebGL minigames were embedded directly in the Vue shell, and the venue's big-screen queue and leaderboard boards ran as separate broadcast pages fed by the same socket stream.",
        systemFocus:
            "Keeping player state, venue screens and game sessions in sync in realtime across phones and stage displays.",
        stack: [
            "Vue 3",
            "TypeScript",
            "Vuetify",
            "Pinia",
            "Vue Router",
            "Vuelidate",
            "Socket.IO",
            "Axios",
            "Unity WebGL",
        ],
        link: {
            href: "https://www.linkedin.com/posts/fwz_menas-first-fighting-games-festival-and-activity-7470393645016293376-eSdI",
            label: "Event recap",
        },
        image: {
            src: "/images/projects/arena.webp",
            width: 900,
            height: 1125,
            alt: "Key art for Qabda, the FWZ fighting-games tournament brand the Arena companion app served",
        },
        featured: false,
    },
    {
        slug: "ess-esports-summit",
        title: "ESS — Esports Summit",
        year: 2025,
        kicker: "Broadcast · Engineering & Live Operations",
        categories: ["broadcast"],
        description:
            "Built the live HUDs for every title at Esports Summit that needed real-time data on screen, then worked the event itself — running the dashboards live and directing the stage and broadcast screens as Screen Director.",
        systemFocus:
            "Live HUDs across multiple game titles, operated under show conditions where there is no second take.",
        stack: [
            "HTML",
            "CSS",
            "JavaScript",
            "Three.js",
            "GSAP",
            "Framer Motion",
            "CasparCG",
            "NDI",
            "SDI",
            "ATEM APIs",
        ],
        link: {
            href: "https://www.linkedin.com/posts/ahmed-abdel-latif-03398036_and-its-a-wrap-on-ess25-as-esports-summit-activity-7384135951733735424-rJdf",
            label: "Event recap",
        },
        image: {
            src: "/images/projects/ess.webp",
            width: 1200,
            height: 800,
            alt: "Esports Summit main stage with the League of Legends broadcast HUD on the arena screen above a live crowd",
        },
        featured: false,
    },
    {
        slug: "virtual-restaurant",
        title: "Virtual Restaurant",
        year: 2026,
        kicker: "WebAR · Front-end",
        categories: ["interactive"],
        description:
            "Front-end for a WebAR fine-dining experience. Built the interface layer presenting the restaurant's dishes and spaces, and handled integration with the WebAR runtime so 3D content anchored correctly on a phone in a real room.",
        systemFocus:
            "Presenting restaurant content in AR without breaking tracking on mobile.",
        stack: ["HTML", "CSS", "JavaScript", "WebAR"],
        link: { href: "https://youtu.be/YfkPUAzF6PI", label: "Watch demo" },
        image: {
            src: "/images/projects/virtual-restaurant.webp",
            width: 480,
            height: 270,
            alt: "WebAR fine-dining experience viewed through a mobile device",
        },
        featured: false,
    },
    {
        slug: "red-bull-arcade",
        title: "Red Bull Arcade",
        year: 2024,
        kicker: "Interactive Installation · Front-end",
        categories: ["interactive"],
        description:
            "Interactive main menu for a Red Bull arcade activation. A standalone HTML front-end for the cabinet display: four games presented on one screen, and selecting one launches it for the player.",
        systemFocus:
            "A walk-up menu the public operates unattended, with no instructions and no staff.",
        stack: ["HTML", "CSS", "JavaScript"],
        link: {
            href: "https://www.linkedin.com/posts/ahmed-abdel-latif-03398036_esports-gaming-redbull-activity-7305195848525647872-htOv/",
            label: "Activation recap",
        },
        image: {
            src: "/images/projects/red-bull-arcade.webp",
            width: 480,
            height: 270,
            alt: "Red Bull arcade cabinet main menu screen listing the available games",
        },
        featured: false,
    },
];

/**
 * Derived, never hand-maintained. A second literal array would drift out of sync
 * with `featured` the first time someone edited one and not the other.
 */
export const featuredProjects: Project[] = projects.filter(
    (project) => project.featured,
);
