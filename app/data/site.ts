export const site = {
    name: "Marwan Shbeeb",
    fullName: "Marwan Ahmed Shbeeb",
    role: "Frontend Developer",
    tagline: "Realtime broadcast graphics and production web applications.",
    location: "Giza, Egypt",
    email: "amarawan56@gmail.com",
    links: {
        linkedin: "https://www.linkedin.com/in/marwan-shbeeb",
        github: "https://github.com/omenway",
    },
    nav: [
        { to: "/projects", label: "Projects" },
        { to: "/about", label: "About" },
        { to: "/contact", label: "Contact" },
    ],
    tech: [
        "TypeScript",
        "Vue 3",
        "Nuxt",
        "Pinia",
        "Tailwind CSS",
        "GSAP",
        "Three.js",
        "Socket.IO",
        "CasparCG",
        "NDI / SDI",
    ],
} as const;
