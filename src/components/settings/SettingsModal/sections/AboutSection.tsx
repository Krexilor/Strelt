// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "../SettingsModal.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { StreltMark } from "../../../icons/index.ts"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_INFO } from "../../../../config/app.ts"

// ABOUT SECTION -----------------------------------------------------------------------------------------------------------------------------------|
export default function AboutSection() {
    return (
        <div className = {styles.section}>
            <div className = {styles.sectionHeader}>
                <h3 className = {styles.sectionTitle}>About</h3>
                <p className = {styles.sectionSubtitle}>
                    Application metadata and licensing information.
                </p>
            </div>

            <div className = {styles.aboutHero}>
                <StreltMark className = {styles.aboutLogo} />

                <div className = {styles.aboutBrand}>
                    <span className = {styles.aboutName}>{APP_INFO.name}</span>
                    <span className = {styles.aboutVersion}>v{APP_INFO.version}</span>
                </div>
            </div>

            <div className = {styles.group}>
                <div className = {[styles.row, styles.rowFirst].join(" ")}>
                    <span className = {styles.rowLabel}>Version</span>
                    <span className = {styles.metaValue}>v{APP_INFO.version}</span>
                </div>

                <div className = {styles.row}>
                    <span className = {styles.rowLabel}>License</span>
                    <span className = {styles.metaValue}>{APP_INFO.license}</span>
                </div>

                <div className = {styles.row}>
                    <span className = {styles.rowLabel}>Repository</span>
                    <a
                        className = {styles.metaLink}
                        href = {APP_INFO.repository}
                        target = "_blank"
                        rel = "noopener noreferrer"
                    >
                        {APP_INFO.repository.replace("https://", "")}
                    </a>
                </div>
            </div>
        </div>
    )
}
