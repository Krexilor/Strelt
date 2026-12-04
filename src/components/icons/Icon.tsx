// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
import type { IconProps } from "./types.ts"

// BRAND -------------------------------------------------------------------------------------------------------------------------------------------|
export function StreltMark({ className }: IconProps) {
    return (
        <svg
            className = {className}
            viewBox = "0 0 64 64"
            fill = "none"
            aria-hidden = "true"
        >
            <g strokeLinejoin = "round" strokeWidth = "2.5">
                <path
                    d = "M30 9 L10 57 L30 45.5 Z"
                    fill = "var(--accent-hover)"
                    stroke = "var(--accent-hover)"
                />
                <path
                    d = "M34 9 L54 57 L34 45.5 Z"
                    fill = "var(--accent-active)"
                    stroke = "var(--accent-active)"
                />
                <path
                    d = "M32 51 L26 57 L38 57 Z"
                    fill = "var(--accent)"
                    stroke = "var(--accent)"
                />
            </g>
        </svg>
    )
}

// NAVIGATION --------------------------------------------------------------------------------------------------------------------------------------|

// (1) Sidebar Collapse Icon
export function SidebarCollapseIcon({ className }: IconProps) {
    return (
        <svg
            className = {className}
            viewBox = "0 0 16 16"
            fill = "none"
            stroke = "currentColor"
            strokeWidth = "1.4"
            strokeLinecap = "round"
            strokeLinejoin = "round"
            aria-hidden = "true"
        >
            <rect x = "2" y = "2.5" width = "12" height = "11" rx = "2" />
            <line x1 = "6" y1 = "2.5" x2 = "6" y2 = "13.5" />
            <polyline points = "10.5,6.25 8.5,8 10.5,9.75" />
        </svg>
    )
}

// (2) Sidebar Expand Icon
export function SidebarExpandIcon({ className }: IconProps) {
    return (
        <svg
            className = {className}
            viewBox = "0 0 16 16"
            fill = "none"
            stroke = "currentColor"
            strokeWidth = "1.4"
            strokeLinecap = "round"
            strokeLinejoin = "round"
            aria-hidden = "true"
        >
            <rect x = "2" y = "2.5" width = "12" height = "11" rx = "2" />
            <line x1 = "6" y1 = "2.5" x2 = "6" y2 = "13.5" />
            <polyline points = "9,6.25 11,8 9,9.75" />
        </svg>
    )
}

// (3) Home Icon
export function HomeIcon({ className }: IconProps) {
    return (
        <svg
            className = {className}
            viewBox = "0 0 16 16"
            fill = "none"
            stroke = "currentColor"
            strokeWidth = "1.5"
            strokeLinecap = "round"
            strokeLinejoin = "round"
            aria-hidden = "true"
        >
            <path
                d = "M2.75 7.15 C2.75 6.77 2.92 6.4 3.22 6.16 L7.37 2.78 C7.74 2.48 8.26 2.48 8.63 2.78 L12.78 6.16 C13.08 6.4 13.25 6.77 13.25 7.15 V12.25 C13.25 12.94 12.69 13.5 12 13.5 H4 C3.31 13.5 2.75 12.94 2.75 12.25 Z"
                fill = "currentColor"
                fillOpacity = "0.14"
            />
            <path d = "M8 13.5 V9.5" />
        </svg>
    )
}

// UTILITY -----------------------------------------------------------------------------------------------------------------------------------------|

// (1) Settings Icon
export function SettingsIcon({ className }: IconProps) {
    return (
        <svg
            className = {className}
            viewBox = "0 0 16 16"
            fill = "none"
            stroke = "currentColor"
            strokeWidth = "1.5"
            strokeLinecap = "round"
            strokeLinejoin = "round"
            aria-hidden = "true"
        >
            <path
                d = "M6.7 1.89 H9.3 L9.25 3.63 L11.16 4.73 L12.64 3.82 L13.94 6.07 L12.41 6.9 V9.1 L13.94 9.93 L12.64 12.18 L11.16 11.27 L9.25 12.37 L9.3 14.11 H6.7 L6.75 12.37 L4.84 11.27 L3.36 12.18 L2.06 9.93 L3.59 9.1 V6.9 L2.06 6.07 L3.36 3.82 L4.84 4.73 L6.75 3.63 Z M10.15 8 A2.15 2.15 0 1 0 5.85 8 A2.15 2.15 0 1 0 10.15 8 Z"
                fill = "currentColor"
                fillOpacity = "0.14"
                fillRule = "evenodd"
            />
        </svg>
    )
}

// (2) Close Icon
export function CloseIcon({ className }: IconProps) {
    return (
        <svg
            className = {className}
            viewBox = "0 0 16 16"
            fill = "none"
            stroke = "currentColor"
            strokeWidth = "1.5"
            strokeLinecap = "round"
            strokeLinejoin = "round"
            aria-hidden = "true"
        >
            <line x1 = "4.5" y1 = "4.5" x2 = "11.5" y2 = "11.5" />
            <line x1 = "11.5" y1 = "4.5" x2 = "4.5" y2 = "11.5" />
        </svg>
    )
}

// (3) Appearance Icon
export function AppearanceIcon({ className }: IconProps) {
    return (
        <svg
            className = {className}
            viewBox = "0 0 16 16"
            fill = "none"
            stroke = "currentColor"
            strokeWidth = "1.5"
            strokeLinecap = "round"
            strokeLinejoin = "round"
            aria-hidden = "true"
        >
            <circle cx = "8" cy = "8" r = "5.5" />
            <path
                d = "M8 2.5 A5.5 5.5 0 0 1 8 13.5 Z"
                fill = "currentColor"
                fillOpacity = "0.22"
            />
        </svg>
    )
}

// (4) General Icon
export function GeneralIcon({ className }: IconProps) {
    return (
        <svg
            className = {className}
            viewBox = "0 0 16 16"
            fill = "none"
            stroke = "currentColor"
            strokeWidth = "1.5"
            strokeLinecap = "round"
            strokeLinejoin = "round"
            aria-hidden = "true"
        >
            <path d = "M2.5 5 H4.25" />
            <path d = "M7.75 5 H13.5" />
            <circle cx = "6" cy = "5" r = "1.75" fill = "currentColor" fillOpacity = "0.14" />
            <path d = "M2.5 11 H8.25" />
            <path d = "M11.75 11 H13.5" />
            <circle cx = "10" cy = "11" r = "1.75" fill = "currentColor" fillOpacity = "0.14" />
        </svg>
    )
}

// (5) About Icon
export function AboutIcon({ className }: IconProps) {
    return (
        <svg
            className = {className}
            viewBox = "0 0 16 16"
            fill = "none"
            stroke = "currentColor"
            strokeWidth = "1.5"
            strokeLinecap = "round"
            strokeLinejoin = "round"
            aria-hidden = "true"
        >
            <circle
                cx = "8"
                cy = "8"
                r = "5.5"
                fill = "currentColor"
                fillOpacity = "0.14"
            />
            <path d = "M8 7.5 V11" />
            <circle cx = "8" cy = "5.1" r = "0.7" fill = "currentColor" stroke = "none" />
        </svg>
    )
}
