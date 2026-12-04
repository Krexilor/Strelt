// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import type { ComponentType } from "react"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { HomeIcon } from "../../icons/index.ts"
import type { IconProps } from "../../icons/index.ts"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { ROUTES } from "../../../config/routes.ts"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
export interface NavItem {
    id: string
    label: string
    to: string
    icon: ComponentType<IconProps>
    end?: boolean
}

// NAVIGATION --------------------------------------------------------------------------------------------------------------------------------------|
export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
    { id: "home", label: "Home", to: ROUTES.home, icon: HomeIcon, end: true }
]
