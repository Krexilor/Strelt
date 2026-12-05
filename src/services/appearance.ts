// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import type { ThemeId } from "../config/themes.ts"
import { applyFavicon } from "../config/themes.ts"
import type { Settings, UiScale } from "../config/settings.ts"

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

export function applyAppearance(settings: Pick<Settings, "theme" | "uiScale" | "reduceMotion">): void {
    applyTheme(settings.theme)
    applyUiScale(settings.uiScale)
    applyReduceMotion(settings.reduceMotion)
}
