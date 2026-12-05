// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useEffect } from "react"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import type { ThemeId } from "../config/themes.ts"
import type { UiScale } from "../config/settings.ts"
import {
    applyReduceMotion,
    applyTheme,
    applyUiScale,
    DEFAULT_SETTINGS,
    parseBooleanSetting,
    parseThemeId,
    parseUiScale,
    SETTINGS_KEYS
} from "../config/settings.ts"

// HOOKS -------------------------------------------------------------------------------------------------------------------------------------------|
import { usePersistentState } from "./usePersistentState.ts"

// OPTIONS -----------------------------------------------------------------------------------------------------------------------------------------|
const themeOptions = {
    parse: parseThemeId,
    serialize: (value: ThemeId) => value
}

const uiScaleOptions = {
    parse: parseUiScale,
    serialize: String
}

const reduceMotionOptions = {
    parse: (raw: string) => parseBooleanSetting(raw, DEFAULT_SETTINGS.reduceMotion),
    serialize: String
}

const showSplashOptions = {
    parse: (raw: string) => parseBooleanSetting(raw, DEFAULT_SETTINGS.showSplash),
    serialize: String
}

// HOOKS -------------------------------------------------------------------------------------------------------------------------------------------|
export function useSettings() {
    const [theme, setTheme] = usePersistentState<ThemeId>(
        SETTINGS_KEYS.theme,
        DEFAULT_SETTINGS.theme,
        themeOptions
    )
    const [uiScale, setUiScale] = usePersistentState<UiScale>(
        SETTINGS_KEYS.uiScale,
        DEFAULT_SETTINGS.uiScale,
        uiScaleOptions
    )
    const [reduceMotion, setReduceMotion] = usePersistentState<boolean>(
        SETTINGS_KEYS.reduceMotion,
        DEFAULT_SETTINGS.reduceMotion,
        reduceMotionOptions
    )
    const [showSplash, setShowSplash] = usePersistentState<boolean>(
        SETTINGS_KEYS.showSplash,
        DEFAULT_SETTINGS.showSplash,
        showSplashOptions
    )

    return {
        theme,
        setTheme,
        uiScale,
        setUiScale,
        reduceMotion,
        setReduceMotion,
        showSplash,
        setShowSplash
    }
}

export function useAppearanceSync() {
    const { theme, uiScale, reduceMotion } = useSettings()

    useEffect(() => {
        applyTheme(theme)
    }, [theme])

    useEffect(() => {
        applyUiScale(uiScale)
    }, [uiScale])

    useEffect(() => {
        applyReduceMotion(reduceMotion)
    }, [reduceMotion])
}
