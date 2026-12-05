// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import type { ReactNode } from "react"
import { useLocation } from "react-router"
import { useMemo, useRef, useState } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./AppShell.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import Sidebar from "../Sidebar/Sidebar.tsx"
import StatusBar from "../StatusBar/StatusBar.tsx"
import { SettingsIcon } from "../../icons/index.ts"
import SettingsModal from "../../settings/SettingsModal/SettingsModal.tsx"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { PRIMARY_NAV_ITEMS } from "../Sidebar/navigation.ts"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
interface AppShellProps {
    children?: ReactNode
    revealReady?: boolean
    animateReveal?: boolean
    logoHidden?: boolean
}

// APP SHELL ---------------------------------------------------------------------------------------------------------------------------------------|
export default function AppShell({
    children,
    revealReady = true,
    animateReveal = false,
    logoHidden = false
}: AppShellProps) {
    const location = useLocation()
    const [settingsOpen, setSettingsOpen] = useState(false)
    const [restoreSettingsFocus, setRestoreSettingsFocus] = useState(false)
    const settingsButtonRef = useRef<HTMLButtonElement>(null)

    const pageTitle = useMemo(() => {
        const matched = PRIMARY_NAV_ITEMS.find((item) =>
            item.end
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to)
        )
        return matched?.label ?? "Home"
    }, [location.pathname])

    const workspaceClasses = [
        styles.workspace,
        !revealReady ? styles.workspaceHidden : "",
        animateReveal && revealReady ? styles.workspaceReveal : ""
    ].filter(Boolean).join(" ")

    const statusBarClasses = [
        !revealReady ? styles.statusBarHidden : "",
        animateReveal && revealReady ? styles.statusBarReveal : ""
    ].filter(Boolean).join(" ")

    return (
        <div className = {styles.shell}>
            <div className = {styles.body}>
                <Sidebar
                    revealed = {revealReady}
                    animateReveal = {animateReveal}
                    logoHidden = {logoHidden}
                />

                <div className = {workspaceClasses}>
                    <header className = {styles.topbar}>
                        <span className = {styles.pageTitle}>{pageTitle}</span>

                        <button
                            ref = {settingsButtonRef}
                            type = "button"
                            className = {[
                                styles.topbarButton,
                                settingsOpen ? styles.topbarButtonActive : ""
                            ].filter(Boolean).join(" ")}
                            onClick = {(event) => {
                                setRestoreSettingsFocus(event.detail === 0)
                                setSettingsOpen(true)
                            }}
                            aria-haspopup = "dialog"
                            aria-expanded = {settingsOpen}
                            aria-label = "Settings"
                            title = "Settings"
                        >
                            <SettingsIcon className = {styles.topbarIcon} />
                        </button>
                    </header>

                    <main className = {styles.content}>
                        {children}
                    </main>
                </div>
            </div>

            <StatusBar className = {statusBarClasses} />

            <SettingsModal
                open = {settingsOpen}
                onClose = {() => setSettingsOpen(false)}
                triggerRef = {settingsButtonRef}
                restoreFocus = {restoreSettingsFocus}
            />
        </div>
    )
}
