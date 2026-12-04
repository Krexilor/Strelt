// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useCallback, useState } from "react"
import { BrowserRouter, Navigate, Route, Routes } from "react-router"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./App.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import AppShell from "../components/AppShell/AppShell.tsx"
import SplashScreen from "../components/SplashScreen/SplashScreen.tsx"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { ROUTES } from "../config/routes.ts"

// APPLICATION -------------------------------------------------------------------------------------------------------------------------------------|
export default function App() {
    const [showSplash, setShowSplash] = useState(true)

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
