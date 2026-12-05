// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useCallback, useEffect, useRef, useState } from "react"
import type { KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Sidebar.module.css"

// COMPONENTS -------------------------------------------------------------------------------------------------------------------------------------|
import SidebarItem from "./SidebarItem.tsx"
import { SidebarCollapseIcon, SidebarExpandIcon, StreltMark } from "../../icons/index.ts"

// CONFIG -------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_INFO } from "../../../config/app.ts"
import { PRIMARY_NAV_ITEMS } from "./navigation.ts"
import { useSettings } from "../../../hooks/useSettings.ts"
import { getSettings, updateSettings } from "../../../services/settingsStore.ts"
import { DEFAULT_SIDEBAR_WIDTH, SIDEBAR_WIDTH_LIMITS } from "../../../config/settings.ts"

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const MIN_WIDTH = SIDEBAR_WIDTH_LIMITS.min
const MAX_WIDTH = SIDEBAR_WIDTH_LIMITS.max
const COLLAPSED_WIDTH = 54
const KEYBOARD_RESIZE_STEP = 16

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
interface SidebarProps {
    revealed?: boolean
    animateReveal?: boolean
    logoHidden?: boolean
}

// HELPERS -----------------------------------------------------------------------------------------------------------------------------------------|
function clampWidth(width: number): number {
    return Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, width))
}

function setWidth(width: number): void {
    updateSettings({ sidebarWidth: width })
}

// SIDEBAR -----------------------------------------------------------------------------------------------------------------------------------------|
export default function Sidebar({
    revealed = true,
    animateReveal = false,
    logoHidden = false
}: SidebarProps) {
    const { sidebarWidth, sidebarCollapsed: collapsed } = useSettings()

    const [liveWidth, setLiveWidth] = useState<number | null>(null)

    const liveWidthRef = useRef(sidebarWidth)
    const dragStartXRef = useRef(0)
    const dragStartWidthRef = useRef(sidebarWidth)

    const isResizing = liveWidth !== null
    const width = liveWidth ?? sidebarWidth

    const toggleCollapsed = useCallback(() => {
        updateSettings({ sidebarCollapsed: !getSettings().sidebarCollapsed })
    }, [])

    useEffect(() => {
        const handleShortcut = (event: KeyboardEvent) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "b") {
                event.preventDefault()
                toggleCollapsed()
            }
        }

        window.addEventListener("keydown", handleShortcut)
        return () => window.removeEventListener("keydown", handleShortcut)
    }, [toggleCollapsed])

    useEffect(() => {
        if (!isResizing) return

        const previousCursor = document.body.style.cursor
        const previousUserSelect = document.body.style.userSelect
        document.body.style.cursor = "col-resize"
        document.body.style.userSelect = "none"

        const handlePointerMove = (event: PointerEvent) => {
            const next = clampWidth(dragStartWidthRef.current + event.clientX - dragStartXRef.current)
            liveWidthRef.current = next
            setLiveWidth(next)
        }

        const stopResizing = () => {
            setWidth(liveWidthRef.current)
            setLiveWidth(null)
        }

        window.addEventListener("pointermove", handlePointerMove)
        window.addEventListener("pointerup", stopResizing)
        window.addEventListener("pointercancel", stopResizing)

        return () => {
            document.body.style.cursor = previousCursor
            document.body.style.userSelect = previousUserSelect
            window.removeEventListener("pointermove", handlePointerMove)
            window.removeEventListener("pointerup", stopResizing)
            window.removeEventListener("pointercancel", stopResizing)
        }
    }, [isResizing])

    const handleResizePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (collapsed || event.button !== 0) return
        event.preventDefault()
        dragStartXRef.current = event.clientX
        dragStartWidthRef.current = width
        liveWidthRef.current = width
        setLiveWidth(width)
    }

    const handleResizeKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
        if (collapsed) return

        if (event.key === "ArrowLeft") {
            event.preventDefault()
            setWidth(clampWidth(width - KEYBOARD_RESIZE_STEP))
        }
        else if (event.key === "ArrowRight") {
            event.preventDefault()
            setWidth(clampWidth(width + KEYBOARD_RESIZE_STEP))
        }
        else if (event.key === "Home") {
            event.preventDefault()
            setWidth(DEFAULT_SIDEBAR_WIDTH)
        }
    }

    const sidebarClasses = [
        styles.sidebar,
        isResizing ? styles.sidebarResizing : "",
        collapsed ? styles.sidebarCollapsed : "",
        !revealed ? styles.sidebarHidden : "",
        animateReveal && revealed ? styles.sidebarReveal : ""
    ].filter(Boolean).join(" ")

    const resizerClasses = [
        styles.resizer,
        isResizing ? styles.resizerActive : "",
        collapsed ? styles.resizerCollapsed : "",
        !revealed ? styles.resizerHidden : ""
    ].filter(Boolean).join(" ")

    const logoAnchorClasses = [
        styles.logoAnchor,
        logoHidden ? styles.logoAnchorHidden : ""
    ].filter(Boolean).join(" ")

    const brandLogo = (
        <span className = {logoAnchorClasses} data-strelt-logo-target = "true">
            <StreltMark className = {styles.logo} />
        </span>
    )

    return (
        <>
            <aside
                className = {sidebarClasses}
                style = {{ width: collapsed ? COLLAPSED_WIDTH : width }}
                aria-label = "Sidebar"
            >
                <div className = {styles.header}>
                    <div className = {styles.brand}>
                        {collapsed ? (
                            <button
                                type = "button"
                                className = {`${styles.logoSlot} ${styles.railToggle}`}
                                onClick = {toggleCollapsed}
                                aria-label = "Expand sidebar"
                                title = "Expand sidebar (Ctrl+B)"
                            >
                                {brandLogo}
                                <SidebarExpandIcon className = {styles.railExpandIcon} />
                            </button>
                        ) : (
                            <span className = {styles.logoSlot}>
                                {brandLogo}
                            </span>
                        )}

                        <span className = {styles.brandName}>{APP_INFO.name}</span>
                    </div>

                    <button
                        type = "button"
                        className = {styles.iconButton}
                        onClick = {toggleCollapsed}
                        tabIndex = {collapsed ? -1 : 0}
                        aria-hidden = {collapsed}
                        aria-label = "Collapse sidebar"
                        title = "Collapse sidebar (Ctrl+B)"
                    >
                        <SidebarCollapseIcon className = {styles.icon} />
                    </button>
                </div>

                <nav className = {styles.body} aria-label = "Primary navigation">
                    {PRIMARY_NAV_ITEMS.map((item) => (
                        <SidebarItem key = {item.id} item = {item} collapsed = {collapsed} />
                    ))}

                    <hr className = {styles.separator} />
                </nav>
            </aside>

            <div
                className = {resizerClasses}
                role = "separator"
                aria-orientation = "vertical"
                aria-label = "Resize sidebar"
                aria-valuemin = {MIN_WIDTH}
                aria-valuemax = {MAX_WIDTH}
                aria-valuenow = {width}
                tabIndex = {collapsed ? -1 : 0}
                onPointerDown = {handleResizePointerDown}
                onDoubleClick = {() => setWidth(DEFAULT_SIDEBAR_WIDTH)}
                onKeyDown = {handleResizeKeyDown}
            />
        </>
    )
}
