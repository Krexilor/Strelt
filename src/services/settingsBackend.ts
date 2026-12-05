// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { invoke } from "@tauri-apps/api/core"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { isThemeId } from "../config/themes.ts"
import type { Settings, UiScale } from "../config/settings.ts"
import { DEFAULT_SETTINGS, SIDEBAR_WIDTH_LIMITS, UI_SCALE_OPTIONS } from "../config/settings.ts"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
export interface SettingsBackend {
    load: () => Promise<Settings>
    update: (patch: Partial<Settings>) => Promise<Settings>
    reset: () => Promise<Settings>
}

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const BROWSER_STORAGE_KEY = "strelt.settings"

// HELPERS -----------------------------------------------------------------------------------------------------------------------------------------|
function isTauriRuntime(): boolean {
    return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window
}

export function normalizeSettings(raw: unknown): Settings {
    const source = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>
    const { theme, uiScale, reduceMotion, showSplash, sidebarWidth, sidebarCollapsed } = source

    return {
        theme: isThemeId(theme) ? theme : DEFAULT_SETTINGS.theme,
        uiScale: UI_SCALE_OPTIONS.includes(uiScale as UiScale) ? (uiScale as UiScale) : DEFAULT_SETTINGS.uiScale,
        reduceMotion: typeof reduceMotion === "boolean" ? reduceMotion : DEFAULT_SETTINGS.reduceMotion,
        showSplash: typeof showSplash === "boolean" ? showSplash : DEFAULT_SETTINGS.showSplash,
        sidebarWidth: typeof sidebarWidth === "number" && Number.isFinite(sidebarWidth)
            ? Math.min(SIDEBAR_WIDTH_LIMITS.max, Math.max(SIDEBAR_WIDTH_LIMITS.min, sidebarWidth))
            : DEFAULT_SETTINGS.sidebarWidth,
        sidebarCollapsed: typeof sidebarCollapsed === "boolean" ? sidebarCollapsed : DEFAULT_SETTINGS.sidebarCollapsed
    }
}

function readBrowserSettings(): Settings {
    try {
        const raw = window.localStorage.getItem(BROWSER_STORAGE_KEY)
        return normalizeSettings(raw ? JSON.parse(raw) : null)
    }
    catch {
        return DEFAULT_SETTINGS
    }
}

function writeBrowserSettings(settings: Settings): void {
    try {
        window.localStorage.setItem(BROWSER_STORAGE_KEY, JSON.stringify(settings))
    }
    catch {
        // Ignore storage errors in restricted contexts
    }
}

// BACKENDS ----------------------------------------------------------------------------------------------------------------------------------------|
const tauriBackend: SettingsBackend = {
    load: async () => normalizeSettings(await invoke("get_settings")),
    update: async (patch) => normalizeSettings(await invoke("update_settings", { patch })),
    reset: async () => normalizeSettings(await invoke("reset_settings"))
}

const browserBackend: SettingsBackend = {
    load: async () => readBrowserSettings(),
    update: async (patch) => {
        const next = normalizeSettings({ ...readBrowserSettings(), ...patch })
        writeBrowserSettings(next)
        return next
    },
    reset: async () => {
        writeBrowserSettings(DEFAULT_SETTINGS)
        return DEFAULT_SETTINGS
    }
}

export const settingsBackend: SettingsBackend = isTauriRuntime() ? tauriBackend : browserBackend
