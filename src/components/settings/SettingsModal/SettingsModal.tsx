// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import type { RefObject } from "react"
import { createPortal } from "react-dom"
import { useEffect, useId, useRef, useState } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./SettingsModal.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { CloseIcon } from "../../icons/index.ts"
import AboutSection from "./sections/AboutSection.tsx"
import GeneralSection from "./sections/GeneralSection.tsx"
import AppearanceSection from "./sections/AppearanceSection.tsx"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { SETTINGS_TABS } from "./settingsNav.ts"
import type { SettingsTabId } from "./settingsNav.ts"

// SERVICES ----------------------------------------------------------------------------------------------------------------------------------------|
import { resetSettings, updateSettings } from "../../../services/settingsStore.ts"

// HOOKS -------------------------------------------------------------------------------------------------------------------------------------------|
import { useSettings } from "../../../hooks/useSettings.ts"

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const EXIT_DURATION_MS = 140

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
interface SettingsModalProps {
    open: boolean
    onClose: () => void
    triggerRef?: RefObject<HTMLButtonElement | null>
    restoreFocus?: boolean
}

// SETTINGS MODAL ----------------------------------------------------------------------------------------------------------------------------------|
export default function SettingsModal({ open, onClose, triggerRef, restoreFocus = false }: SettingsModalProps) {
    const titleId = useId()
    const panelRef = useRef<HTMLDivElement>(null)
    const wasOpenRef = useRef(false)
    const [rendered, setRendered] = useState(open)
    const [activeTab, setActiveTab] = useState<SettingsTabId>("appearance")

    const settings = useSettings()

    const isExiting = rendered && !open

    useEffect(() => {
        if (open) {
            setRendered(true)
            return
        }

        if (!rendered) return

        const timer = window.setTimeout(() => {
            setRendered(false)
        }, EXIT_DURATION_MS)

        return () => window.clearTimeout(timer)
    }, [open, rendered])

    useEffect(() => {
        if (open && rendered) {
            wasOpenRef.current = true
            panelRef.current?.focus()
            return
        }

        if (!open && wasOpenRef.current) {
            wasOpenRef.current = false
            if (restoreFocus) {
                triggerRef?.current?.focus()
            }
        }
    }, [open, rendered, restoreFocus, triggerRef])

    useEffect(() => {
        if (!open) return

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault()
                onClose()
            }
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [open, onClose])

    if (!rendered) return null

    const activeTabMeta = SETTINGS_TABS.find((tab) => tab.id === activeTab)

    const backdropClasses = [
        styles.backdrop,
        isExiting ? styles.backdropExiting : ""
    ].filter(Boolean).join(" ")

    const panelClasses = [
        styles.panel,
        isExiting ? styles.panelExiting : ""
    ].filter(Boolean).join(" ")

    return createPortal(
        <div
            className = {backdropClasses}
            onMouseDown = {(event) => {
                if (event.target === event.currentTarget) {
                    onClose()
                }
            }}
        >
            <div
                ref = {panelRef}
                tabIndex = {-1}
                className = {panelClasses}
                role = "dialog"
                aria-modal = "true"
                aria-labelledby = {titleId}
            >
                <div className = {styles.header}>
                    <div className = {styles.headerTitleGroup}>
                        <h2 id = {titleId} className = {styles.title}>Settings</h2>
                        {activeTabMeta && (
                            <>
                                <span className = {styles.titleDivider} aria-hidden = "true">/</span>
                                <span className = {styles.titleSection}>{activeTabMeta.label}</span>
                            </>
                        )}
                    </div>

                    <div className = {styles.headerActions}>
                        <span className = {styles.escHint} aria-hidden = "true">Esc</span>

                        <button
                            type = "button"
                            className = {styles.closeButton}
                            onClick = {onClose}
                            aria-label = "Close settings"
                            title = "Close (Esc)"
                        >
                            <CloseIcon className = {styles.closeIcon} />
                        </button>
                    </div>
                </div>

                <div className = {styles.layout}>
                    <nav className = {styles.nav} aria-label = "Settings sections">
                        {SETTINGS_TABS.map((tab) => {
                            const Icon = tab.icon
                            const isActive = activeTab === tab.id

                            return (
                                <button
                                    key = {tab.id}
                                    type = "button"
                                    aria-current = {isActive ? "page" : undefined}
                                    className = {[
                                        styles.navTab,
                                        isActive ? styles.navTabActive : ""
                                    ].filter(Boolean).join(" ")}
                                    onClick = {() => setActiveTab(tab.id)}
                                >
                                    <Icon className = {styles.navTabIcon} />
                                    <span>{tab.label}</span>
                                </button>
                            )
                        })}
                    </nav>

                    <div className = {styles.pane}>
                        <div key = {activeTab} className = {styles.sectionFrame}>
                            {activeTab === "appearance" && (
                                <AppearanceSection
                                    theme = {settings.theme}
                                    onThemeChange = {(theme) => updateSettings({ theme })}
                                    uiScale = {settings.uiScale}
                                    onUiScaleChange = {(uiScale) => updateSettings({ uiScale })}
                                    reduceMotion = {settings.reduceMotion}
                                    onReduceMotionChange = {(reduceMotion) => updateSettings({ reduceMotion })}
                                />
                            )}

                            {activeTab === "general" && (
                                <GeneralSection
                                    showSplash = {settings.showSplash}
                                    onShowSplashChange = {(showSplash) => updateSettings({ showSplash })}
                                    onResetAllSettings = {resetSettings}
                                />
                            )}

                            {activeTab === "about" && <AboutSection />}
                        </div>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    )
}
