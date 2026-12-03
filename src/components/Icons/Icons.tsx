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
