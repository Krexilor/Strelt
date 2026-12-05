// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import type { ThemeId } from "./themes.ts"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
export type UiScale = 90 | 100 | 110 | 125

export interface Settings {
    theme: ThemeId
    uiScale: UiScale
    reduceMotion: boolean
    showSplash: boolean
    sidebarWidth: number
    sidebarCollapsed: boolean
}

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
export const UI_SCALE_OPTIONS: readonly UiScale[] = [90, 100, 110, 125]

export const SIDEBAR_WIDTH_LIMITS = { min: 180, max: 420 } as const
export const DEFAULT_SIDEBAR_WIDTH = 240

// Mirrors Settings::default() in Rust, used before the first load and in browser mode
export const DEFAULT_SETTINGS: Settings = {
    theme: "nocturne",
    uiScale: 100,
    reduceMotion: false,
    showSplash: true,
    sidebarWidth: DEFAULT_SIDEBAR_WIDTH,
    sidebarCollapsed: false
}
