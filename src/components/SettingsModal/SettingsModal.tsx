// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import type { RefObject } from "react"
import { createPortal } from "react-dom"
import { useEffect, useId, useRef, useState } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./SettingsModal.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { CloseIcon } from "../Icons/Icons.tsx"

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const EXIT_DURATION_MS = 120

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
                    <h2 id = {titleId} className = {styles.title}>Settings</h2>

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

                <div className = {styles.body} />
            </div>
        </div>,
        document.body
    )
}
