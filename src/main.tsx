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

// SERVICES ----------------------------------------------------------------------------------------------------------------------------------------|
import { applyAppearance } from "./services/appearance.ts"
import { initSettings } from "./services/settingsStore.ts"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import "./styles/global.css"

// ENTRY POINT -------------------------------------------------------------------------------------------------------------------------------------|
async function bootstrap() {
    applyAppearance(await initSettings())

    createRoot(document.getElementById("root")!).render(
        <StrictMode>
            <App />
        </StrictMode>
    )
}

void bootstrap()
