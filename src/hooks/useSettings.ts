// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useEffect, useSyncExternalStore } from "react"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import type { Settings } from "../config/settings.ts"

// SERVICES ----------------------------------------------------------------------------------------------------------------------------------------|
import { applyAppearance } from "../services/appearance.ts"
import { getSettings, subscribe } from "../services/settingsStore.ts"

// HOOKS -------------------------------------------------------------------------------------------------------------------------------------------|
export function useSettings(): Settings {
    return useSyncExternalStore(subscribe, getSettings)
}

export function useAppearanceSync(): void {
    const { theme, uiScale, reduceMotion } = useSettings()

    useEffect(() => {
        applyAppearance({ theme, uiScale, reduceMotion })
    }, [theme, uiScale, reduceMotion])
}
