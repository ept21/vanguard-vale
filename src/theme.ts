export const theme = {
    colors: {
        background: {
            default: "#080808", // Deep Ebony
            paper: "#FCFCFA",   // Paper White
        },
        primary: {
            navy: "#1A2B3C",    // Savile Row Navy
            gold: "#B5A642",    // Brass Highlight
        },
        text: {
            primary: "#FCFCFA", // Paper White on Ebony
            secondary: "#A1A1AA", // Muted text
            inverse: "#080808", // Ebony on Paper White
        },
        border: {
            subtle: "rgba(252, 252, 250, 0.1)",
            strong: "rgba(252, 252, 250, 0.2)",
        }
    },
    fonts: {
        serif: "var(--font-cormorant-garamond)",
        sans: "var(--font-geist-sans)",
    },
    spacing: {
        container: "mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl",
        section: "py-24 sm:py-32",
    }
} as const;
