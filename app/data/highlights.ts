import type { Highlight, HighlightClip, HighlightItem } from "#shared/types/project";
import { projects } from "~/data/projects";

/**
 * The homepage roll, in display order. Each card plays its clips in turn; each
 * clip is cut by scripts/build-clips.mjs, which also holds its in-point and
 * length. `event` is where the footage aired, which can be narrower than the
 * project's own kicker.
 */
const authored: Highlight[] = [
    {
        title: "Producer",
        clips: [
            {
                name: "associate-producer",
                skill: "Associate producer",
                event: "MPL MENA Season 10",
                projectSlug: "mpl-mena-s10-associate-producer",
            },
            {
                name: "watch-party",
                skill: "Event producer",
                event: "MPL MENA S10 Grand Finals watch party",
                projectSlug: "mpl-mena-s10-watch-party",
            },
        ],
    },
    {
        title: "Broadcast developer",
        clips: [
            {
                name: "player-cam",
                skill: "Player-cam automation",
                event: "ESS 25",
                projectSlug: "player-cam-automation",
            },
            {
                name: "valorant-hud",
                skill: "Valorant HUD",
                event: "Red Bull Home Ground 2025 final",
                projectSlug: "valorant-broadcast-hud",
            },
        ],
    },
    {
        title: "FOH director",
        clips: [
            {
                name: "ess-opening",
                skill: "Opening ceremony, 10,000+ attendees",
                event: "ESS 25",
                projectSlug: "venue-screens-opening-ceremonies",
            },
            {
                name: "redbull-opening",
                skill: "Opening ceremony",
                event: "Red Bull Home Ground 2025",
                projectSlug: "venue-screens-opening-ceremonies",
            },
        ],
    },
];

/** A slug that matches no project fails the build instead of shipping a dead link. */
function projectOf(clip: HighlightClip) {
    const project = projects.find((candidate) => candidate.slug === clip.projectSlug);
    if (!project) {
        throw new Error(
            `Highlight "${clip.name}" points at unknown project "${clip.projectSlug}".`,
        );
    }
    return project;
}

/**
 * Derived from `projects`, so a card's link and signature styling can never
 * drift from the projects its clips belong to.
 */
export const highlights: HighlightItem[] = authored.map((highlight) => {
    const clipProjects = highlight.clips.map(projectOf);
    return {
        title: highlight.title,
        href: `/projects#${clipProjects[0]!.discipline}`,
        signature: clipProjects.some((project) => project.signature),
        clips: highlight.clips.map((clip) => ({
            name: clip.name,
            skill: clip.skill,
            event: clip.event,
            video: `/video/highlights/${clip.name}.mp4`,
            poster: `/images/highlights/${clip.name}.webp`,
        })),
    };
});
