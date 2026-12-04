// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import type { ComponentType } from "react"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { AboutIcon, AppearanceIcon, GeneralIcon } from "../../icons/index.ts"
import type { IconProps } from "../../icons/index.ts"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
export type SettingsTabId = "appearance" | "general" | "about"

export interface SettingsTabDefinition {
    id: SettingsTabId
    label: string
    icon: ComponentType<IconProps>
}

// SETTINGS NAVIGATION -----------------------------------------------------------------------------------------------------------------------------|
export const SETTINGS_TABS: readonly SettingsTabDefinition[] = [
    { id: "appearance", label: "Appearance", icon: AppearanceIcon },
    { id: "general", label: "General", icon: GeneralIcon },
    { id: "about", label: "About", icon: AboutIcon }
]
