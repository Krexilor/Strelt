// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import type { ReactNode } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./AppShell.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import Sidebar from "../Sidebar/Sidebar.tsx"
import StatusBar from "../StatusBar/StatusBar.tsx"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
interface AppShellProps {
    children?: ReactNode
}

// APP SHELL ---------------------------------------------------------------------------------------------------------------------------------------|
export default function AppShell({ children }: AppShellProps) {
    return (
        <div className = {styles.shell}>
            <div className = {styles.body}>
                <Sidebar />

                <div className = {styles.workspace}>
                    <header className = {styles.topbar} />

                    <main className = {styles.content}>
                        {children}
                    </main>
                </div>
            </div>

            <StatusBar />
        </div>
    )
}
