// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

// FONTS -------------------------------------------------------------------------------------------------------------------------------------------|
import "@fontsource/ibm-plex-mono/400.css"
import "@fontsource/ibm-plex-mono/500.css"
import "@fontsource/ibm-plex-mono/600.css"
import "@fontsource-variable/instrument-sans"

// APPLICATION -------------------------------------------------------------------------------------------------------------------------------------|
import App from "./app/App.tsx"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { applyInitialAppearance } from "./config/settings.ts"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import "./styles/global.css"

// ENTRY POINT -------------------------------------------------------------------------------------------------------------------------------------|
applyInitialAppearance()

const root = createRoot(document.getElementById("root")!)

root.render(
    <StrictMode>
        <App />
    </StrictMode>
)
