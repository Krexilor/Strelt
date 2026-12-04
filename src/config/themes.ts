// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
export type ThemeId = "nocturne" | "obsidian" | "verdant" | "dusk" | "ember"

export interface ThemePalette {
    bg: string
    surface: string
    border: string
    accent: string
    accentHover: string
    accentActive: string
}

export interface ThemeDefinition {
    id: ThemeId
    label: string
    description: string
    palette: ThemePalette
}

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
export const THEMES: readonly ThemeDefinition[] = [
    {
        id: "nocturne",
        label: "Nocturne",
        description: "Warm charcoal · Gold",
        palette: {
            bg: "#121110",
            surface: "#1a1918",
            border: "#2e2c2a",
            accent: "#d9a82e",
            accentHover: "#e8bc45",
            accentActive: "#bd9020"
        }
    },
    {
        id: "obsidian",
        label: "Obsidian",
        description: "Deep slate · Azure",
        palette: {
            bg: "#0e1116",
            surface: "#151a22",
            border: "#27303e",
            accent: "#5b9cf6",
            accentHover: "#78b0ff",
            accentActive: "#4482da"
        }
    },
    {
        id: "verdant",
        label: "Verdant",
        description: "Forest dark · Jade",
        palette: {
            bg: "#0e1311",
            surface: "#141c18",
            border: "#26342d",
            accent: "#4eb883",
            accentHover: "#66cc98",
            accentActive: "#3ca06e"
        }
    },
    {
        id: "dusk",
        label: "Dusk",
        description: "Plum charcoal · Violet",
        palette: {
            bg: "#121016",
            surface: "#1a1721",
            border: "#2e293a",
            accent: "#9d7df2",
            accentHover: "#b397ff",
            accentActive: "#8565d9"
        }
    },
    {
        id: "ember",
        label: "Ember",
        description: "Volcanic soot · Copper",
        palette: {
            bg: "#141010",
            surface: "#1d1717",
            border: "#332929",
            accent: "#e36d53",
            accentHover: "#f2856d",
            accentActive: "#c95840"
        }
    }
]

const THEME_MAP: Record<ThemeId, ThemeDefinition> = Object.fromEntries(
    THEMES.map((theme) => [theme.id, theme])
) as Record<ThemeId, ThemeDefinition>

// HELPERS -----------------------------------------------------------------------------------------------------------------------------------------|
export function isThemeId(value: unknown): value is ThemeId {
    return typeof value === "string" && value in THEME_MAP
}

export function getThemeDefinition(id: ThemeId): ThemeDefinition {
    return THEME_MAP[id] ?? THEMES[0]
}

export function buildFaviconSvg(id: ThemeId): string {
    const { accentHover, accentActive, accent } = getThemeDefinition(id).palette

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><g stroke-linejoin="round" stroke-width="2.5"><path d="M30 9 L10 57 L30 45.5 Z" fill="${accentHover}" stroke="${accentHover}"/><path d="M34 9 L54 57 L34 45.5 Z" fill="${accentActive}" stroke="${accentActive}"/><path d="M32 51 L26 57 L38 57 Z" fill="${accent}" stroke="${accent}"/></g></svg>`
}

export function applyFavicon(id: ThemeId): void {
    if (typeof document === "undefined") return

    let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']")
    if (!link) {
        link = document.createElement("link")
        link.rel = "icon"
        link.type = "image/svg+xml"
        document.head.appendChild(link)
    }

    link.type = "image/svg+xml"
    link.href = `data:image/svg+xml,${encodeURIComponent(buildFaviconSvg(id))}`
}
