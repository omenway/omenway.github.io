export type Category = "web-platform" | "broadcast" | "interactive";

export interface CategoryFilter {
    value: Category | "all";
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

export interface Project {
    slug: string;
    title: string;
    year: number;
    kicker: string;
    categories: Category[];
    description: string;
    systemFocus: string;
    stack: string[];
    /**
     * `null` means deliberately absent, not "not filled in yet". Arena has no
     * public link by decision, and consumers must render an explicit empty state
     * rather than a broken call to action.
     */
    link: ProjectLink | null;
    image: ProjectImage | null;
    featured: boolean;
}

export interface WorkHistoryEntry {
    role: string;
    company: string;
    period: string;
    summary: string;
    /** Renders as a single line rather than a full entry. */
    compact: boolean;
}
