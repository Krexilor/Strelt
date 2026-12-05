import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

import pkg from "./package.json" with { type: "json" }
import tauriConfig from "./src-tauri/tauri.conf.json" with { type: "json" }

export default defineConfig({
    plugins: [react()],
    clearScreen: false,
    server: {
        port: 5173,
        strictPort: true,
        watch: {
            ignored: ["**/src-tauri/**"]
        }
    },

    define: {
        __APP_NAME__: JSON.stringify(tauriConfig.productName),
        __APP_VERSION__: JSON.stringify(pkg.version)
    }
})
