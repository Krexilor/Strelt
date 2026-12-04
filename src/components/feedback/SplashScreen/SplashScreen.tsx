// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useCallback, useEffect, useRef, useState } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./SplashScreen.module.css"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_INFO } from "../../../config/app.ts"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
interface SplashScreenProps {
    durationMs?: number
    onComplete: () => void
}

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const DEFAULT_DURATION_MS = 2050
const EXIT_DURATION_MS = 220

// COMPONENT ---------------------------------------------------------------------------------------------------------------------------------------|
export default function SplashScreen({ durationMs = DEFAULT_DURATION_MS, onComplete }: SplashScreenProps) {
    const [exiting, setExiting] = useState(false)
    const exitedRef = useRef(false)
    const exitTimerRef = useRef<number | null>(null)
    const onCompleteRef = useRef(onComplete)
    onCompleteRef.current = onComplete

    const triggerExit = useCallback(() => {
        if (exitedRef.current) return
        exitedRef.current = true
        setExiting(true)

        exitTimerRef.current = window.setTimeout(() => {
            onCompleteRef.current()
        }, EXIT_DURATION_MS)
    }, [])

    useEffect(() => {
        const autoTimer = window.setTimeout(() => {
            triggerExit()
        }, durationMs)

        return () => {
            window.clearTimeout(autoTimer)
            if (exitTimerRef.current !== null) {
                window.clearTimeout(exitTimerRef.current)
            }
        }
    }, [durationMs, triggerExit])

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                triggerExit()
            }
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [triggerExit])

    return (
        <div
            className = {`${styles.splash} ${exiting ? styles.splashExiting : ""}`}
            role = "dialog"
            aria-modal = "true"
            aria-label = "Strelt launch screen"
            onClick = {triggerExit}
        >
            <div className = {styles.lockup}>
                <div className = {styles.markWrapper}>
                    <svg
                        className = {styles.mark}
                        viewBox = "0 0 64 64"
                        fill = "none"
                        aria-hidden = "true"
                    >
                        <g strokeLinejoin = "round" strokeWidth = "2.5">
                            <path
                                className = {styles.facetLeftPath}
                                pathLength = {100}
                                d = "M30 9 L10 57 L30 45.5 Z"
                            />
                            <path
                                className = {styles.facetRightPath}
                                pathLength = {100}
                                d = "M34 9 L54 57 L34 45.5 Z"
                            />
                            <path
                                className = {styles.facetTrailPath}
                                pathLength = {100}
                                d = "M32 51 L26 57 L38 57 Z"
                            />
                        </g>
                    </svg>
                </div>

                <span className = {styles.divider} aria-hidden = "true" />

                <div className = {styles.wordmarkMask}>
                    <h1 className = {styles.title}>{APP_INFO.name}</h1>
                </div>
            </div>
        </div>
    )
}
