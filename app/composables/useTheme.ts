type Theme = "light" | "dark";

/**
 * Toggle state for the colour theme.
 *
 * The source of truth on the page is the `data-theme` attribute on <html>,
 * which the no-flash inline script in nuxt.config.ts sets before first paint.
 * This composable only mirrors that into reactive state for the toggle button
 * and writes the user's choice back to the attribute and localStorage.
 *
 * `useState` shares one value across every component that calls this, so the
 * header button and any future consumer stay in sync.
 */
export function useTheme() {
    const theme = useState<Theme>("theme", () => "light");

    onMounted(() => {
        // Adopt whatever the inline script already resolved, rather than
        // assuming light — otherwise the button would show the wrong icon for a
        // returning dark-mode visitor until their first click.
        const current = document.documentElement.getAttribute("data-theme");
        theme.value = current === "dark" ? "dark" : "light";
    });

    function set(next: Theme) {
        theme.value = next;
        document.documentElement.setAttribute("data-theme", next);
        try {
            localStorage.setItem("theme", next);
        } catch {
            // Private-mode or blocked storage: the choice just won't persist
            // across reloads. Not worth surfacing.
        }
    }

    function toggle() {
        set(theme.value === "dark" ? "light" : "dark");
    }

    return { theme, toggle };
}
