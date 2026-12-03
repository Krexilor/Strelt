// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./Sidebar.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { StreltMark } from "../Icons/Icons.tsx"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_INFO } from "../../config/app.ts"

// SIDEBAR -----------------------------------------------------------------------------------------------------------------------------------------|
export default function Sidebar() {
    return (
        <aside className = {styles.sidebar} aria-label = "Sidebar">
            <div className = {styles.header}>
                <span className = {styles.logoSlot}>
                    <StreltMark className = {styles.logo} />
                </span>
                <span className = {styles.brandName}>{APP_INFO.name}</span>
            </div>

            <nav className = {styles.body} aria-label = "Primary navigation" />
        </aside>
    )
}
