// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useCallback, useState } from "react"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import SplashScreen from "../components/SplashScreen/SplashScreen.tsx"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./App.module.css"

// APPLICATION -------------------------------------------------------------------------------------------------------------------------------------|
export default function App() {
    const [showSplash, setShowSplash] = useState(true)

    const handleSplashComplete = useCallback(() => {
        setShowSplash(false)
    }, [])

    return (
        <>
            {showSplash && <SplashScreen onComplete = {handleSplashComplete} />}
            
            <main className = {styles.app}>

            </main>
        </>
    )
}
