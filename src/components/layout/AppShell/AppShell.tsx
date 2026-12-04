// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import type { ReactNode } from "react"
import { useRef, useState } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./AppShell.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { SettingsIcon } from "../../icons/index.ts"

import Sidebar from "../Sidebar/Sidebar.tsx"
import StatusBar from "../StatusBar/StatusBar.tsx"
import SettingsModal from "../../settings/SettingsModal/SettingsModal.tsx"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
interface AppShellProps {
    children?: ReactNode
}

// APP SHELL ---------------------------------------------------------------------------------------------------------------------------------------|
export default function AppShell({ children }: AppShellProps) {
    const [settingsOpen, setSettingsOpen] = useState(false)
    const [restoreSettingsFocus, setRestoreSettingsFocus] = useState(false)
    const settingsButtonRef = useRef<HTMLButtonElement>(null)

    return (
        <div className = {styles.shell}>
            <div className = {styles.body}>
                <Sidebar />

                <div className = {styles.workspace}>
                    <header className = {styles.topbar}>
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

            <StatusBar />

            <SettingsModal
                open = {settingsOpen}
                onClose = {() => setSettingsOpen(false)}
                triggerRef = {settingsButtonRef}
                restoreFocus = {restoreSettingsFocus}
            />
        </div>
    )
}
