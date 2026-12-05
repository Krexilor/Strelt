// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useCallback, useEffect, useRef, useState } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./SplashScreen.module.css"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_INFO } from "../../../config/app.ts"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
interface SplashScreenProps {
    holdMs?: number
    onStartReveal: () => void
    onComplete: () => void
}

type SplashPhase = "intro" | "flying"

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const DEFAULT_HOLD_MS = 1240
const FLIGHT_DURATION_MS = 540
const REDUCED_MOTION_EXIT_MS = 180

// HELPERS -----------------------------------------------------------------------------------------------------------------------------------------|
function prefersReducedMotion(): boolean {
    if (typeof document !== "undefined" && document.documentElement.dataset.reducedMotion === "true") {
        return true
    }

    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
        return false
    }

    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

// COMPONENT ---------------------------------------------------------------------------------------------------------------------------------------|
export default function SplashScreen({
    holdMs = DEFAULT_HOLD_MS,
    onStartReveal,
    onComplete
}: SplashScreenProps) {
    const [phase, setPhase] = useState<SplashPhase>("intro")

    const markFlightRef = useRef<HTMLDivElement>(null)
    const markWrapperRef = useRef<HTMLDivElement>(null)
    const markRef = useRef<SVGSVGElement>(null)

    const flightStartedRef = useRef(false)
    const completedRef = useRef(false)
    const finishTimerRef = useRef<number | null>(null)
    const flightAnimRef = useRef<Animation | null>(null)

    const onStartRevealRef = useRef(onStartReveal)
    const onCompleteRef = useRef(onComplete)
    onStartRevealRef.current = onStartReveal
    onCompleteRef.current = onComplete

    const finishSplash = useCallback(() => {
        if (completedRef.current) return
        completedRef.current = true
        onStartRevealRef.current()
        onCompleteRef.current()
    }, [])

    const startFlight = useCallback(() => {
        if (flightStartedRef.current || completedRef.current) return
        flightStartedRef.current = true
        setPhase("flying")
        onStartRevealRef.current()

        if (prefersReducedMotion()) {
            finishTimerRef.current = window.setTimeout(finishSplash, REDUCED_MOTION_EXIT_MS)
            return
        }

        const markFlightEl = markFlightRef.current
        const markWrapperEl = markWrapperRef.current
        const markEl = markRef.current
        const targetEl = document.querySelector<HTMLElement>("[data-strelt-logo-target]")

        if (markFlightEl && markEl && targetEl) {
            if (markWrapperEl && typeof markWrapperEl.getAnimations === "function") {
                for (const animation of markWrapperEl.getAnimations()) {
                    animation.pause()
                }
            }

            const flightRect = markFlightEl.getBoundingClientRect()
            const sourceRect = markEl.getBoundingClientRect()
            const targetRect = targetEl.getBoundingClientRect()

            if (sourceRect.width > 0 && targetRect.width > 0) {
                const sourceCenterX = sourceRect.left + sourceRect.width / 2
                const sourceCenterY = sourceRect.top + sourceRect.height / 2
                const targetCenterX = targetRect.left + targetRect.width / 2
                const targetCenterY = targetRect.top + targetRect.height / 2

                const dx = targetCenterX - sourceCenterX
                const dy = targetCenterY - sourceCenterY
                const scale = targetRect.width / sourceRect.width

                markFlightEl.style.transformOrigin = `${sourceCenterX - flightRect.left}px ${sourceCenterY - flightRect.top}px`

                if (typeof markFlightEl.animate === "function") {
                    flightAnimRef.current = markFlightEl.animate(
                        [
                            { transform: "translate3d(0px, 0px, 0) scale(1)" },
                            { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})` }
                        ],
                        {
                            duration: FLIGHT_DURATION_MS,
                            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                            fill: "forwards"
                        }
                    )
                }
            }
        }

        finishTimerRef.current = window.setTimeout(finishSplash, FLIGHT_DURATION_MS)
    }, [finishSplash])

    useEffect(() => {
        flightStartedRef.current = false
        completedRef.current = false

        const holdTimer = window.setTimeout(() => {
            startFlight()
        }, prefersReducedMotion() ? 450 : holdMs)

        return () => {
            window.clearTimeout(holdTimer)
            if (finishTimerRef.current !== null) {
                window.clearTimeout(finishTimerRef.current)
                finishTimerRef.current = null
            }
            if (flightAnimRef.current) {
                flightAnimRef.current.cancel()
                flightAnimRef.current = null
            }
        }
    }, [holdMs, startFlight])

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                startFlight()
            }
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [startFlight])

    const isFlying = phase === "flying"

    return (
        <div
            className = {[
                styles.splash,
                isFlying ? styles.splashFlying : ""
            ].filter(Boolean).join(" ")}
            role = "dialog"
            aria-modal = "true"
            aria-label = "Strelt launch screen"
            onClick = {startFlight}
        >
            <div className = {styles.backdrop} aria-hidden = "true">
                <div className = {styles.ambientGlow} />
            </div>

            <div className = {styles.lockup}>
                <div ref = {markFlightRef} className = {styles.markFlight}>
                    <div ref = {markWrapperRef} className = {styles.markWrapper}>
                        <svg
                            ref = {markRef}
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
                </div>

                <span className = {styles.divider} aria-hidden = "true" />

                <div className = {styles.wordmarkMask}>
                    <h1 className = {styles.title}>{APP_INFO.name}</h1>
                </div>
            </div>
        </div>
    )
}
