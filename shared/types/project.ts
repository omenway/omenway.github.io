export type Discipline =
    | "screen-direction"
    | "observing-replay"
    | "producing"
    | "graphics-tech"
    | "creative"
    | "software";

export interface DisciplineInfo {
    value: Discipline;
    label: string;
}

export interface ProjectLink {
    href: string;
    label: string;
}

export interface ProjectImage {
    src: string;
    width: number;
    height: number;
    alt: string;
}

/**
 * One media slot on a project. A `null` source means the asset has not been
 * supplied yet: the slot renders as a labelled placeholder, and MEDIA_TODO.md
 * lists exactly which value to fill in. `label` says what belongs in the slot;
 * for a video it is also the iframe's accessible title once the ID is set.
 */
export type ProjectMedia =
    | { kind: "image"; label: string; image: ProjectImage | null }
    | { kind: "youtube"; label: string; videoId: string | null; start: number };

export interface Project {
    slug: string;
    title: string;
    /** Event or client for credits; the existing category line for software work. */
    kicker: string | null;
    discipline: Discipline;
    /** What I personally controlled. `null` on software work, which predates the field. */
    role: string | null;
    description: string | null;
    /** Kept from the original software and HUD cards; `null` on production credits. */
    systemFocus: string | null;
    /** Kept from the original software and HUD cards; `null` on production credits. */
    year: number | null;
    tags: string[];
    link: ProjectLink | null;
    media: ProjectMedia[];
    /** The signature project: rendered with extra visual weight. */
    signature: boolean;
}

/** One clip on a highlight card, as authored. */
export interface HighlightClip {
    /** File name shared by the clip and its poster, as built by scripts/build-clips.mjs. */
    name: string;
    /** What the clip shows. */
    skill: string;
    /** Where it aired. */
    event: string;
    /** The project it belongs to. Must match a `Project.slug`. */
    projectSlug: string;
}

/** One card in the homepage highlight roll, as authored: a role and the clips that show it. */
export interface Highlight {
    title: string;
    /** Played in this order, one after the other. */
    clips: HighlightClip[];
}

/** A clip resolved to its files, ready to render. */
export interface HighlightClipItem {
    name: string;
    skill: string;
    event: string;
    video: string;
    poster: string;
}

/** A card resolved against its clips' projects, ready to render. */
export interface HighlightItem {
    title: string;
    /** The first clip's project group on the Work page. */
    href: string;
    /** Set when any clip belongs to the signature project. */
    signature: boolean;
    clips: HighlightClipItem[];
}

export interface WorkHistoryEntry {
    role: string;
    company: string;
    period: string;
    summary: string;
    /** Renders as a single line rather than a full entry. */
    compact: boolean;
}
