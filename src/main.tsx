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

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import "./styles/global.css"

// ENTRY POINT -------------------------------------------------------------------------------------------------------------------------------------|
const root = createRoot(document.getElementById("root")!)

root.render(
    <StrictMode>
        <App />
    </StrictMode>
)
