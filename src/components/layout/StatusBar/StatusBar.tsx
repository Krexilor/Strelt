// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./StatusBar.module.css"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_INFO } from "../../../config/app.ts"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
interface StatusBarProps {
    className?: string
}

// STATUS BAR --------------------------------------------------------------------------------------------------------------------------------------|
export default function StatusBar({ className }: StatusBarProps) {
    const classes = [styles.statusBar, className].filter(Boolean).join(" ")

    return (
        <footer className = {classes} aria-label = "Status bar">
            <div className = {styles.group} />
            <div className = {`${styles.group} ${styles.right}`} />

            <span className = {styles.version}>v{APP_INFO.version}</span>
        </footer>
    )
}
