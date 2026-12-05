// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import type { ThemeId } from "./themes.ts"
import { applyFavicon, isThemeId } from "./themes.ts"

// HELPERS -----------------------------------------------------------------------------------------------------------------------------------------|
import { removePersistentKeys } from "../hooks/usePersistentState.ts"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
export type UiScale = 90 | 100 | 110 | 125

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
export const SETTINGS_KEYS = {
    theme: "strelt.settings.theme",
    uiScale: "strelt.settings.uiScale",
    reduceMotion: "strelt.settings.reduceMotion",
    showSplash: "strelt.settings.showSplash",
    sidebarWidth: "strelt.sidebar.width",
    sidebarCollapsed: "strelt.sidebar.collapsed"
} as const

export const DEFAULT_SETTINGS = {
    theme: "nocturne" as ThemeId,
    uiScale: 100 as UiScale,
    reduceMotion: false,
    showSplash: true
} as const

export const DEFAULT_SIDEBAR_WIDTH = 240
export const DEFAULT_SIDEBAR_COLLAPSED = false

export const UI_SCALE_OPTIONS: readonly UiScale[] = [90, 100, 110, 125]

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

export function applyReduceMotion(reduce: boolean): void {
    if (reduce) {
        document.documentElement.dataset.reducedMotion = "true"
    }
    else {
        delete document.documentElement.dataset.reducedMotion
    }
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
        const rawReduceMotion = window.localStorage.getItem(SETTINGS_KEYS.reduceMotion)

        applyTheme(rawTheme !== null ? parseThemeId(rawTheme) : DEFAULT_SETTINGS.theme)
        applyUiScale(rawScale !== null ? parseUiScale(rawScale) : DEFAULT_SETTINGS.uiScale)
        applyReduceMotion(
            rawReduceMotion !== null
                ? parseBooleanSetting(rawReduceMotion, DEFAULT_SETTINGS.reduceMotion)
                : DEFAULT_SETTINGS.reduceMotion
        )
    }
    catch {
        applyTheme(DEFAULT_SETTINGS.theme)
        applyUiScale(DEFAULT_SETTINGS.uiScale)
        applyReduceMotion(DEFAULT_SETTINGS.reduceMotion)
    }
}

// RESET ACTIONS -----------------------------------------------------------------------------------------------------------------------------------|
export function resetAllAppSettings(): void {
    removePersistentKeys([
        SETTINGS_KEYS.theme,
        SETTINGS_KEYS.uiScale,
        SETTINGS_KEYS.reduceMotion,
        SETTINGS_KEYS.showSplash,
        SETTINGS_KEYS.sidebarWidth,
        SETTINGS_KEYS.sidebarCollapsed
    ])
    applyTheme(DEFAULT_SETTINGS.theme)
    applyUiScale(DEFAULT_SETTINGS.uiScale)
    applyReduceMotion(DEFAULT_SETTINGS.reduceMotion)
}

export function relaunchApplication(): void {
    window.location.reload()
}
