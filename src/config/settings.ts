// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { applyFavicon, isThemeId } from "./themes.ts"
import type { ThemeId } from "./themes.ts"

// HELPERS -----------------------------------------------------------------------------------------------------------------------------------------|
import { removePersistentKeys } from "../hooks/usePersistentState.ts"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
export type UiScale = 90 | 100 | 110 | 125
export type CodeFontSize = 12 | 13 | 14 | 15 | 16

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
export const SETTINGS_KEYS = {
    theme: "strelt.settings.theme",
    uiScale: "strelt.settings.uiScale",
    codeFontSize: "strelt.settings.codeFontSize",
    showSplash: "strelt.settings.showSplash",
    sidebarWidth: "strelt.sidebar.width",
    sidebarCollapsed: "strelt.sidebar.collapsed"
} as const

export const DEFAULT_SETTINGS = {
    theme: "nocturne" as ThemeId,
    uiScale: 100 as UiScale,
    codeFontSize: 13 as CodeFontSize,
    showSplash: true
} as const

export const DEFAULT_SIDEBAR_WIDTH = 240
export const DEFAULT_SIDEBAR_COLLAPSED = false

export const UI_SCALE_OPTIONS: readonly UiScale[] = [90, 100, 110, 125]
export const CODE_FONT_SIZE_OPTIONS: readonly CodeFontSize[] = [12, 13, 14, 15, 16]

// PARSERS -----------------------------------------------------------------------------------------------------------------------------------------|
export function parseThemeId(raw: string): ThemeId {
    try {
        const parsed = JSON.parse(raw)
        if (isThemeId(parsed)) return parsed
    }
    catch {
        if (isThemeId(raw)) return raw
    }

    return DEFAULT_SETTINGS.theme
}

export function parseUiScale(raw: string): UiScale {
    const parsed = Number(raw)
    if (UI_SCALE_OPTIONS.includes(parsed as UiScale)) {
        return parsed as UiScale
    }

    return DEFAULT_SETTINGS.uiScale
}

export function parseCodeFontSize(raw: string): CodeFontSize {
    const parsed = Number(raw)
    if (CODE_FONT_SIZE_OPTIONS.includes(parsed as CodeFontSize)) {
        return parsed as CodeFontSize
    }

    return DEFAULT_SETTINGS.codeFontSize
}

export function parseBooleanSetting(raw: string, fallback = true): boolean {
    if (raw === "true") return true
    if (raw === "false") return false
    return fallback
}

// APPEARANCE --------------------------------------------------------------------------------------------------------------------------------------|
export function applyTheme(theme: ThemeId): void {
    document.documentElement.dataset.theme = theme
    applyFavicon(theme)
}

export function applyUiScale(scale: UiScale): void {
    document.documentElement.style.fontSize = `${scale}%`
}

export function applyCodeFontSize(size: CodeFontSize): void {
    document.documentElement.style.setProperty("--code-font-size", `${size}px`)
}

export function readShowSplashPreference(): boolean {
    try {
        const raw = window.localStorage.getItem(SETTINGS_KEYS.showSplash)
        if (raw === null) return DEFAULT_SETTINGS.showSplash
        return parseBooleanSetting(raw, DEFAULT_SETTINGS.showSplash)
    }
    catch {
        return DEFAULT_SETTINGS.showSplash
    }
}

export function applyInitialAppearance(): void {
    try {
        const rawTheme = window.localStorage.getItem(SETTINGS_KEYS.theme)
        const rawScale = window.localStorage.getItem(SETTINGS_KEYS.uiScale)
        const rawCodeSize = window.localStorage.getItem(SETTINGS_KEYS.codeFontSize)

        applyTheme(rawTheme !== null ? parseThemeId(rawTheme) : DEFAULT_SETTINGS.theme)
        applyUiScale(rawScale !== null ? parseUiScale(rawScale) : DEFAULT_SETTINGS.uiScale)
        applyCodeFontSize(rawCodeSize !== null ? parseCodeFontSize(rawCodeSize) : DEFAULT_SETTINGS.codeFontSize)
    }
    catch {
        applyTheme(DEFAULT_SETTINGS.theme)
        applyUiScale(DEFAULT_SETTINGS.uiScale)
        applyCodeFontSize(DEFAULT_SETTINGS.codeFontSize)
    }
}

// RESET ACTIONS -----------------------------------------------------------------------------------------------------------------------------------|
export function resetAllAppSettings(): void {
    removePersistentKeys([
        SETTINGS_KEYS.theme,
        SETTINGS_KEYS.uiScale,
        SETTINGS_KEYS.codeFontSize,
        SETTINGS_KEYS.showSplash,
        SETTINGS_KEYS.sidebarWidth,
        SETTINGS_KEYS.sidebarCollapsed
    ])
    applyTheme(DEFAULT_SETTINGS.theme)
    applyUiScale(DEFAULT_SETTINGS.uiScale)
    applyCodeFontSize(DEFAULT_SETTINGS.codeFontSize)
}

export function relaunchApplication(): void {
    window.location.reload()
}
