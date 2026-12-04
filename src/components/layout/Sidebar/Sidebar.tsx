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
import { DEFAULT_SIDEBAR_COLLAPSED, DEFAULT_SIDEBAR_WIDTH, SETTINGS_KEYS } from "../../../config/settings.ts"

// HOOKS -------------------------------------------------------------------------------------------------------------------------------------------|
import { usePersistentState } from "../../../hooks/usePersistentState.ts"

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const MIN_WIDTH = 180
const MAX_WIDTH = 420
const COLLAPSED_WIDTH = 52
const KEYBOARD_RESIZE_STEP = 16

// HELPERS -----------------------------------------------------------------------------------------------------------------------------------------|
function clampWidth(width: number): number {
    return Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, width))
}

const widthStorageOptions = {
    parse: (raw: string) => {
        const parsed = Number(raw)
        return Number.isFinite(parsed) ? clampWidth(parsed) : DEFAULT_SIDEBAR_WIDTH
    },
    serialize: String
}

const collapsedStorageOptions = {
    parse: (raw: string) => raw === "true",
    serialize: String
}

// SIDEBAR -----------------------------------------------------------------------------------------------------------------------------------------|
export default function Sidebar() {
    const [width, setWidth] = usePersistentState<number>(
        SETTINGS_KEYS.sidebarWidth,
        DEFAULT_SIDEBAR_WIDTH,
        widthStorageOptions
    )
    const [collapsed, setCollapsed] = usePersistentState<boolean>(
        SETTINGS_KEYS.sidebarCollapsed,
        DEFAULT_SIDEBAR_COLLAPSED,
        collapsedStorageOptions
    )
    const [isResizing, setIsResizing] = useState(false)

    const dragStartXRef = useRef(0)
    const dragStartWidthRef = useRef(width)

    const toggleCollapsed = useCallback(() => {
        setCollapsed((prev) => !prev)
    }, [setCollapsed])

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
            const delta = event.clientX - dragStartXRef.current
            setWidth(clampWidth(dragStartWidthRef.current + delta))
        }

        const stopResizing = () => {
            setIsResizing(false)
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
        setIsResizing(true)
    }

    const handleResizeKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
        if (collapsed) return

        if (event.key === "ArrowLeft") {
            event.preventDefault()
            setWidth((prev) => clampWidth(prev - KEYBOARD_RESIZE_STEP))
        }
        else if (event.key === "ArrowRight") {
            event.preventDefault()
            setWidth((prev) => clampWidth(prev + KEYBOARD_RESIZE_STEP))
        }
        else if (event.key === "Home") {
            event.preventDefault()
            setWidth(DEFAULT_SIDEBAR_WIDTH)
        }
    }

    const sidebarClasses = [
        styles.sidebar,
        isResizing ? styles.sidebarResizing : "",
        collapsed ? styles.sidebarCollapsed : ""
    ].filter(Boolean).join(" ")

    const resizerClasses = [
        styles.resizer,
        isResizing ? styles.resizerActive : "",
        collapsed ? styles.resizerCollapsed : ""
    ].filter(Boolean).join(" ")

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
                                <StreltMark className = {styles.logo} />
                                <SidebarExpandIcon className = {styles.railExpandIcon} />
                            </button>
                        ) : (
                            <span className = {styles.logoSlot}>
                                <StreltMark className = {styles.logo} />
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
