// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useCallback, useState } from "react"
import { BrowserRouter, Route, Routes } from "react-router"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./App.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import AppShell from "../components/layout/AppShell/AppShell.tsx"
import SplashScreen from "../components/feedback/SplashScreen/SplashScreen.tsx"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { ROUTES } from "../config/routes.ts"

// SERVICES ----------------------------------------------------------------------------------------------------------------------------------------|
import { getSettings } from "../services/settingsStore.ts"

// HOOKS -------------------------------------------------------------------------------------------------------------------------------------------|
import { useAppearanceSync } from "../hooks/useSettings.ts"

// APPLICATION -------------------------------------------------------------------------------------------------------------------------------------|
export default function App() {
    useAppearanceSync()

    const [splashEnabledOnBoot] = useState<boolean>(() => getSettings().showSplash)
    const [showSplash, setShowSplash] = useState<boolean>(splashEnabledOnBoot)
    const [shellRevealed, setShellRevealed] = useState<boolean>(!splashEnabledOnBoot)
    const [logoHidden, setLogoHidden] = useState<boolean>(splashEnabledOnBoot)

    const handleStartReveal = useCallback(() => {
        setShellRevealed(true)
    }, [])

    const handleSplashComplete = useCallback(() => {
        setLogoHidden(false)
        setShowSplash(false)
    }, [])

    return (
        <div className = {styles.app}>
            {showSplash && (
                <SplashScreen
                    onStartReveal = {handleStartReveal}
                    onComplete = {handleSplashComplete}
                />
            )}

            <BrowserRouter>
                <AppShell
                    revealReady = {shellRevealed}
                    animateReveal = {splashEnabledOnBoot}
                    logoHidden = {logoHidden}
                >
                    <Routes>
                        <Route path = {ROUTES.home} element = {null} />
                    </Routes>
                </AppShell>
            </BrowserRouter>
        </div>
    )
}
