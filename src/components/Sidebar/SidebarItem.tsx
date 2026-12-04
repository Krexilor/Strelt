// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { NavLink } from "react-router"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Sidebar.module.css"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
import type { NavItem } from "./navigation.ts"

interface SidebarItemProps {
    item: NavItem
    collapsed: boolean
}

// SIDEBAR ITEM ------------------------------------------------------------------------------------------------------------------------------------|
export default function SidebarItem({ item, collapsed }: SidebarItemProps) {
    const Icon = item.icon

    return (
        <NavLink
            to = {item.to}
            end = {item.end}
            title = {collapsed ? item.label : undefined}
            className = {({ isActive }) => [
                styles.navItem,
                isActive ? styles.navItemActive : ""
            ].filter(Boolean).join(" ")}
        >
            <span className = {styles.navIconBox}>
                <Icon className = {styles.navIcon} />
            </span>
            <span className = {styles.navLabel}>{item.label}</span>
        </NavLink>
    )
}
