// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "./StatusBar.module.css"

// STATUS BAR --------------------------------------------------------------------------------------------------------------------------------------|
export default function StatusBar() {
    return (
        <footer className = {styles.statusBar} aria-label = "Status bar">
            <div className = {styles.group} />
            <div className = {`${styles.group} ${styles.right}`} />
        </footer>
    )
}
