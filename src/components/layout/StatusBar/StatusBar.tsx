// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./StatusBar.module.css"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_INFO } from "../../../config/app.ts"

// STATUS BAR --------------------------------------------------------------------------------------------------------------------------------------|
export default function StatusBar() {
    return (
        <footer className = {styles.statusBar} aria-label = "Status bar">
            <div className = {styles.group} />
            <div className = {`${styles.group} ${styles.right}`} />

            <span className = {styles.version}>v{APP_INFO.version}</span>
        </footer>
    )
}
