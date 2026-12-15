import type { DisciplineInfo, Project } from "#shared/types/project";

/** Display order of the groups on the Work page. */
export const disciplines: DisciplineInfo[] = [
    { value: "screen-direction", label: "Screen Direction & Vision Mixing" },
    { value: "observing-replay", label: "Observing & Replay" },
    { value: "producing", label: "Producing" },
    { value: "graphics-tech", label: "Graphics & Technical Operations" },
    { value: "creative", label: "Creative" },
    { value: "software", label: "Software" },
];

/**
 * Media slots with a `null` source render as labelled placeholders. Every one
 * of them is listed in MEDIA_TODO.md with the exact value to fill in.
 */
export const projects: Project[] = [
    // Screen Direction & Vision Mixing
    {
        slug: "venue-screens-opening-ceremonies",
        title: "Venue Screens & Opening Ceremonies",
        kicker: "Red Bull Home Ground & ESS 25",
        discipline: "screen-direction",
        role: "Screen director and FOH vision mixer.",
        description:
            "Directed and vision-mixed the venue screens at both events, including both opening ceremonies. ESS 25 drew 10,000+ attendees, and the output carried across the venue, the activation areas and the online stream. Supplied production shots to the sound and lighting teams, called sound cues, and coordinated lighting and screen cues with the producer.",
        systemFocus: null,
        year: null,
        tags: ["Screen direction", "Vision mixing", "Opening ceremonies", "Cue calling"],
        link: null,
        media: [
            {
                kind: "youtube",
                label: "ESS 25 opening ceremony",
                videoId: "shughOn_wyk",
                start: 22441,
            },
            {
                kind: "image",
                label: "ESS 25 main stage",
                image: {
                    src: "/images/work/venue-ess25.webp",
                    width: 800,
                    height: 533,
                    alt: "ESS 25 main stage under green lighting, with the game feed on the centre screen and Samsung branding on the side screens",
                },
            },
            {
                kind: "image",
                label: "Red Bull Home Ground crowd",
                image: {
                    src: "/images/work/venue-redbull-home-ground.webp",
                    width: 800,
                    height: 533,
                    alt: "Red Bull Home Ground crowd holding up phone lights across the arena stands",
                },
            },
            {
                kind: "youtube",
                label: "Red Bull Home Ground 2025 opening ceremony",
                videoId: "ZxQeYySgf-8",
                start: 4203,
            },
        ],
        signature: false,
    },

    // Observing & Replay
    {
        slug: "vcl-mena-live-replay",
        title: "Live Replay",
        kicker: "Road to VCL",
        discipline: "observing-replay",
        role: "Replay operator.",
        description:
            "Configured and operated a vMix Replay system using DeckLink inputs, cutting live replays, round-break packages and map recaps.",
        systemFocus: null,
        year: null,
        tags: ["vMix Replay", "DeckLink", "Valorant"],
        link: null,
        media: [
            {
                kind: "youtube",
                label: "Live replay, Road to VCL: NAL Day 2",
                videoId: "VN6RZGK77qk",
                start: 4245,
            },
            {
                kind: "youtube",
                label: "Replay highlight, Road to VCL: NAL Day 2",
                videoId: "VN6RZGK77qk",
                start: 4548,
            },
        ],
        signature: false,
    },
    {
        slug: "head-observer",
        title: "Head Observer",
        kicker: "ESS 25 · Road to VCL · Samsung Odyssey WarPros · Road to Arabian League",
        discipline: "observing-replay",
        role: "Head observer (Valorant, League of Legends).",
        description:
            "Ran the main in-game camera, researching teams before matches and reading rotations to anticipate kills, clutches and multi-kills.",
        systemFocus: null,
        year: null,
        tags: ["Observing", "Valorant", "League of Legends"],
        link: null,
        media: [
            {
                kind: "youtube",
                label: "Teamfight coverage as head observer, ESS25 Day 6",
                videoId: "IrihesKD2QY",
                start: 4442,
            },
            {
                kind: "youtube",
                label: "Off-cam free cam, ESS25 Day 6",
                videoId: "IrihesKD2QY",
                start: 3022,
            },
            {
                kind: "youtube",
                label: "Off-cam free cam on the Baron, ESS25 Day 6",
                videoId: "IrihesKD2QY",
                start: 8477,
            },
            {
                kind: "youtube",
                label: "Off-cam free cam on the Drake spawn, ESS25 Day 6",
                videoId: "IrihesKD2QY",
                start: 11109,
            },
        ],
        signature: false,
    },

    // Producing
    {
        slug: "mpl-mena-s10-associate-producer",
        title: "Associate Producer",
        kicker: "MPL MENA Season 10 · HERO Productions",
        discipline: "producing",
        role: "Associate producer.",
        description:
            "Built the season storyline and player narratives across 10 teams and 7 weeks of broadcast. Season viewership (total, peak and average) grew about 12% on the previous season.",
        systemFocus: null,
        year: null,
        tags: ["Producing", "Season storyline", "Player narratives"],
        link: null,
        media: [
            {
                kind: "image",
                label: "MPL MENA Season 10 broadcast",
                image: {
                    src: "/images/work/mpl-s10-broadcast.webp",
                    width: 1200,
                    height: 666,
                    alt: "MPL MENA Season 10 broadcast desk with the host, icon, analyst and caster on screen",
                },
            },
            {
                kind: "youtube",
                label: "MPL MENA Season 10 Grand Final broadcast, moment 1",
                videoId: "3hDZifojC0M",
                start: 2148,
            },
            {
                kind: "youtube",
                label: "MPL MENA Season 10 Grand Final broadcast, moment 2",
                videoId: "3hDZifojC0M",
                start: 2819,
            },
            {
                kind: "youtube",
                label: "MPL MENA Season 10 Grand Final broadcast, moment 3",
                videoId: "3hDZifojC0M",
                start: 12909,
            },
        ],
        signature: false,
    },
    {
        slug: "mpl-mena-s10-watch-party",
        title: "Grand Finals Watch Party",
        kicker: "MPL MENA Season 10",
        discipline: "producing",
        role: "Producer, owned the event end to end.",
        description:
            "Owned the watch party end to end for around 1,000 attendees: venue, run of show, lighting, screens and sound, and ran the interview area and talent segments live.",
        systemFocus: null,
        year: null,
        tags: ["Run of show", "Live event", "Talent segments"],
        link: null,
        media: [
            {
                kind: "image",
                label: "Watch party crowd cheering",
                image: {
                    src: "/images/work/watch-party-cheer.webp",
                    width: 800,
                    height: 450,
                    alt: "Watch party crowd on their feet, cheering during the MPL MENA Season 10 Grand Finals",
                },
            },
            {
                kind: "image",
                label: "Watch party crowd",
                image: {
                    src: "/images/work/watch-party-crowd.webp",
                    width: 800,
                    height: 450,
                    alt: "Seated crowd watching the Grand Finals at the open-air watch party venue",
                },
            },
            {
                kind: "image",
                label: "Interview area",
                image: {
                    src: "/images/work/watch-party-interview.webp",
                    width: 800,
                    height: 450,
                    alt: "Team interview in front of the MPL MENA backdrop in the watch party interview area",
                },
            },
        ],
        signature: false,
    },

    // Graphics & Technical Operations
    {
        slug: "player-cam-automation",
        title: "Player-Cam Automation",
        kicker: "Red Bull Home Ground / ESS 25 & 26",
        discipline: "graphics-tech",
        role: "Designed and built it.",
        description:
            "A system linking the observer to Blackmagic ATEM: when the observer selects a player, that player's camera switches automatically, so the player cam always matches the game view. In both clips the game view on stream is the observer's screen, and the player cam follows whichever player is being observed.",
        systemFocus: null,
        year: null,
        tags: ["Blackmagic ATEM", "Automation", "Observer integration"],
        link: {
            href: "/projects/player-cam-automation",
            label: "Read the case study",
        },
        media: [
            {
                kind: "youtube",
                label: "Player cam live at ESS 25 (League of Legends)",
                videoId: "shughOn_wyk",
                start: 27158,
            },
            {
                kind: "youtube",
                label: "Player cam live at the Red Bull Home Ground 2025 final (Valorant)",
                videoId: "ZxQeYySgf-8",
                start: 10462,
            },
        ],
        signature: true,
    },
    {
        slug: "valorant-broadcast-hud",
        title: "Valorant Broadcast HUD",
        kicker: "Broadcast · Realtime Graphics",
        discipline: "graphics-tech",
        role: "Built and operated the HUD live for the Red Bull Home Ground 2025 final.",
        description:
            "Real-time Valorant HUD and control dashboard for live tournament broadcast. Built the overlay layer in HTML, CSS and JavaScript with GSAP animation, fed by a live game-state pipeline and composited over the program feed through CasparCG. Ran on air for the Red Bull Home Ground 2025 final.",
        systemFocus:
            "Low-latency game state on screen, and graphics that stay stable across a full live show.",
        year: 2025,
        tags: ["HTML", "CSS", "JavaScript", "GSAP", "CasparCG", "NDI", "SDI"],
        link: {
            href: "https://www.youtube.com/watch?v=ZxQeYySgf-8&t=10420s",
            label: "Watch on air",
        },
        media: [
            {
                kind: "image",
                label: "Valorant HUD on air",
                image: {
                    src: "/images/projects/valorant-hud.webp",
                    width: 1200,
                    height: 675,
                    alt: "Valorant broadcast overlay showing round score, both team rosters with economy and weapons, and the minimap during a live match",
                },
            },
        ],
        signature: false,
    },
    {
        slug: "league-of-legends-broadcast-hud",
        title: "League of Legends Broadcast HUD",
        kicker: "Broadcast · Realtime Graphics",
        discipline: "graphics-tech",
        role: "Built and operated the HUD on the ESS25 main stage screen.",
        description:
            "Real-time League of Legends HUD and dashboard for live broadcast. Same overlay pipeline as the Valorant HUD, rebuilt around a much denser data model: ten champion builds, per-player gold and KDA, objective and Baron timers, all readable at once. Ran on the main stage screen at ESS25.",
        systemFocus: "Presenting a high-density live data set legibly at stage-screen scale.",
        year: 2025,
        tags: ["HTML", "CSS", "JavaScript", "GSAP", "CasparCG", "NDI", "SDI"],
        link: {
            href: "https://youtu.be/shughOn_wyk?t=27347",
            label: "Watch on air",
        },
        media: [
            {
                kind: "image",
                label: "League of Legends HUD on air",
                image: {
                    src: "/images/projects/lol-hud.webp",
                    width: 1200,
                    height: 675,
                    alt: "League of Legends broadcast overlay showing both team compositions with item builds, gold and KDA, plus objective timers",
                },
            },
        ],
        signature: false,
    },

    // Creative
    {
        slug: "red-bull-respawn",
        title: "Red Bull Respawn",
        kicker: null,
        discipline: "creative",
        role: "Developed the event concept and planned the sequence of segments.",
        description: null,
        systemFocus: null,
        year: null,
        tags: ["Event concept", "Segment planning"],
        link: null,
        // Deliberately no media or link: the event footage was taken down.
        media: [],
        signature: false,
    },
    {
        slug: "al-hakawaty-spirit-blossom",
        title: "Al-Hakawaty & the Spirit Blossom narrative world",
        kicker: "League of Legends Arabia",
        discipline: "creative",
        role: "Wrote the storyline and led the narrative direction.",
        description: null,
        systemFocus: null,
        year: null,
        tags: ["Storyline", "Narrative direction"],
        link: null,
        media: [
            {
                kind: "youtube",
                label: "Al-Hakawaty: Mordekaiser",
                videoId: "QXnGBmdU_SM",
                start: 0,
            },
            {
                kind: "youtube",
                label: "Spirit Blossom: The Tale of Ionia's Magic, episode 3",
                videoId: "-0KNPNuyOfE",
                start: 1,
            },
        ],
        signature: false,
    },

    // Software
    {
        slug: "fwz-esports-platform",
        title: "FWZ Esports Platform",
        kicker: "Web Platform · Ticketing & Commerce",
        discipline: "software",
        role: null,
        description:
            "Ticketing and event platform for ESS, Egypt's major esports event, now in its 6th edition. Built the refund request flow, prize redemption, and on-site activations, then went back through the app to cut redundant network traffic — duplicate calls, over-eager refetching, and an error path that was retrying itself into a loop.",
        systemFocus:
            "Dependable ticketing and refund transactions on event day, in a bilingual EN/AR interface with full RTL support.",
        year: 2026,
        tags: [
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
        media: [
            {
                kind: "image",
                label: "FWZ Esports homepage",
                image: {
                    src: "/images/projects/fwzesports.webp",
                    width: 1200,
                    height: 750,
                    alt: "FWZ Esports Platform homepage showing the ESS event hero, prize pool and ticket countdown",
                },
            },
        ],
        signature: false,
    },
    {
        slug: "arena",
        title: "Arena",
        kicker: "On-ground Event Companion · Realtime",
        discipline: "software",
        role: null,
        description:
            "FWZ's go-to on-ground companion for four years of live events, retired in 2026. Players checked in by QR scan, joined game queues from their phone, and competed on a live leaderboard driven over WebSockets. Unity WebGL minigames were embedded directly in the Vue shell, and the venue's big-screen queue and leaderboard boards ran as separate broadcast pages fed by the same socket stream.",
        systemFocus:
            "Keeping player state, venue screens and game sessions in sync in realtime across phones and stage displays.",
        year: 2026,
        tags: [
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
        media: [
            {
                kind: "image",
                label: "Qabda key art",
                image: {
                    src: "/images/projects/arena.webp",
                    width: 900,
                    height: 1125,
                    alt: "Key art for Qabda, the FWZ fighting-games tournament brand the Arena companion app served",
                },
            },
        ],
        signature: false,
    },
    {
        slug: "ess-esports-summit",
        title: "ESS — Esports Summit",
        kicker: "Broadcast · Engineering & Live Operations",
        discipline: "software",
        role: null,
        description:
            "Built the live HUDs for every title at Esports Summit that needed real-time data on screen, then worked the event itself — running the dashboards live and directing the stage and broadcast screens as Screen Director.",
        systemFocus:
            "Live HUDs across multiple game titles, operated under show conditions where there is no second take.",
        year: 2025,
        tags: [
            "HTML",
            "CSS",
            "JavaScript",
            "Three.js",
            "GSAP",
            "CasparCG",
            "NDI",
            "SDI",
            "ATEM APIs",
        ],
        link: {
            href: "https://www.linkedin.com/posts/ahmed-abdel-latif-03398036_and-its-a-wrap-on-ess25-as-esports-summit-activity-7384135951733735424-rJdf",
            label: "Event recap",
        },
        media: [
            {
                kind: "image",
                label: "ESS main stage",
                image: {
                    src: "/images/projects/ess.webp",
                    width: 1200,
                    height: 800,
                    alt: "Esports Summit main stage with the League of Legends broadcast HUD on the arena screen above a live crowd",
                },
            },
        ],
        signature: false,
    },
    {
        slug: "virtual-restaurant",
        title: "Virtual Restaurant",
        kicker: "WebAR · Front-end",
        discipline: "software",
        role: null,
        description:
            "Front-end for a WebAR fine-dining experience. Built the interface layer presenting the restaurant's dishes and spaces, and handled integration with the WebAR runtime so 3D content anchored correctly on a phone in a real room.",
        systemFocus: "Presenting restaurant content in AR without breaking tracking on mobile.",
        year: 2026,
        tags: ["HTML", "CSS", "JavaScript", "WebAR"],
        link: { href: "https://youtu.be/YfkPUAzF6PI", label: "Watch demo" },
        media: [
            {
                kind: "image",
                label: "Virtual Restaurant on mobile",
                image: {
                    src: "/images/projects/virtual-restaurant.webp",
                    width: 480,
                    height: 270,
                    alt: "WebAR fine-dining experience viewed through a mobile device",
                },
            },
        ],
        signature: false,
    },
    {
        slug: "red-bull-arcade",
        title: "Red Bull Arcade",
        kicker: "Interactive Installation · Front-end",
        discipline: "software",
        role: null,
        description:
            "Interactive main menu for a Red Bull arcade activation. A standalone HTML front-end for the cabinet display: four games presented on one screen, and selecting one launches it for the player.",
        systemFocus:
            "A walk-up menu the public operates unattended, with no instructions and no staff.",
        year: 2024,
        tags: ["HTML", "CSS", "JavaScript"],
        link: {
            href: "https://www.linkedin.com/posts/ahmed-abdel-latif-03398036_esports-gaming-redbull-activity-7305195848525647872-htOv/",
            label: "Activation recap",
        },
        media: [
            {
                kind: "image",
                label: "Red Bull arcade menu",
                image: {
                    src: "/images/projects/red-bull-arcade.webp",
                    width: 480,
                    height: 270,
                    alt: "Red Bull arcade cabinet main menu screen listing the available games",
                },
            },
        ],
        signature: false,
    },
];

/**
 * Derived, never hand-maintained, so it cannot drift from `projects`. Groups
 * follow `disciplines` order; projects keep theirs.
 */
export const projectsByDiscipline = disciplines.map((discipline) => ({
    ...discipline,
    projects: projects.filter((project) => project.discipline === discipline.value),
}));
