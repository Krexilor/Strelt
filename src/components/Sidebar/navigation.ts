// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import type { ComponentType } from "react"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { HomeIcon } from "../Icons/Icons.tsx"
import type { IconProps } from "../Icons/Icons.tsx"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { ROUTES } from "../../config/routes.ts"
import { Routes } from "react-router"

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
