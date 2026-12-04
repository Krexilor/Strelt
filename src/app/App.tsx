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
import { readShowSplashPreference } from "../config/settings.ts"

// HOOKS -------------------------------------------------------------------------------------------------------------------------------------------|
import { useAppearanceSync } from "../hooks/useSettings.ts"

// APPLICATION -------------------------------------------------------------------------------------------------------------------------------------|
export default function App() {
    useAppearanceSync()

    const [showSplash, setShowSplash] = useState<boolean>(readShowSplashPreference)

    const handleSplashComplete = useCallback(() => {
        setShowSplash(false)
    }, [])

    return (
        <div className = {styles.app}>
            {showSplash && <SplashScreen onComplete = {handleSplashComplete} />}

            <BrowserRouter>
                <AppShell>
                    <Routes>
                        <Route path = {ROUTES.home} element = {null} />
                    </Routes>
                </AppShell>
            </BrowserRouter>
        </div>
    )
}
