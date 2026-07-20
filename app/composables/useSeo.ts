import { site } from "~/data/site";

interface SeoOptions {
    title: string;
    description: string;
}

/**
 * Sets the page title plus the Open Graph and Twitter tags that social
 * platforms read when a link is pasted.
 *
 * Centralised because every page needs the same eleven tags with only two
 * values differing. Repeating them per page guarantees they drift — one page
 * ends up with an og:title that no longer matches its heading, and nobody
 * notices because the tags are invisible in the rendered page.
 */
export function useSeo({ title, description }: SeoOptions) {
    // Social scrapers do not resolve relative URLs, so this must be absolute.
    const image = `${site.url}/og.png`;

    useSeoMeta({
        title,
        description,
        ogTitle: title,
        ogDescription: description,
        ogType: "website",
        ogSiteName: site.fullName,
        ogUrl: site.url,
        ogImage: image,
        ogImageWidth: 1200,
        ogImageHeight: 630,
        ogImageAlt: `${site.fullName} — ${site.role}`,
        twitterCard: "summary_large_image",
        twitterTitle: title,
        twitterDescription: description,
        twitterImage: image,
    });
}
