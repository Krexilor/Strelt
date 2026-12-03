// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
export interface IconProps {
    className?: string
}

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
