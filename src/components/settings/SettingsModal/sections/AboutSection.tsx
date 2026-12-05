// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "../SettingsModal.module.css"

// COMPONENTS --------------------------------------------------------------------------------------------------------------------------------------|
import { StreltMark } from "../../../icons/index.ts"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_INFO } from "../../../../config/app.ts"

// HELPERS -----------------------------------------------------------------------------------------------------------------------------------------|
function formatLinkLabel(url: string): string {
    return url.replace(/^https?:\/\//, "")
}

// ABOUT SECTION -----------------------------------------------------------------------------------------------------------------------------------|
export default function AboutSection() {
    return (
        <div className = {styles.section}>
            <div className = {styles.sectionHeader}>
                <h3 className = {styles.sectionTitle}>About</h3>
                <p className = {styles.sectionSubtitle}>
                    Application details, build metadata, and project links.
                </p>
            </div>

            <div className = {styles.aboutHero}>
                <div className = {styles.aboutHeroHeader}>
                    <StreltMark className = {styles.aboutLogo} />

                    <div className = {styles.aboutBrand}>
                        <span className = {styles.aboutName}>{APP_INFO.name}</span>
                        <span className = {styles.aboutTagline}>{APP_INFO.tagline}</span>
                    </div>
                </div>

                <p className = {styles.aboutDescription}>{APP_INFO.description}</p>
            </div>

            <div className = {styles.group}>
                <div className = {[styles.row, styles.rowFirst].join(" ")}>
                    <span className = {styles.rowLabel}>Version</span>
                    <span className = {styles.metaValue}>
                        v{APP_INFO.version} · {APP_INFO.releaseChannel}
                    </span>
                </div>

                <div className = {styles.row}>
                    <span className = {styles.rowLabel}>Author</span>
                    <span className = {styles.metaValue}>{APP_INFO.author}</span>
                </div>

                <div className = {styles.row}>
                    <span className = {styles.rowLabel}>Runtime</span>
                    <span className = {styles.metaValue}>{APP_INFO.runtime}</span>
                </div>

                <div className = {styles.row}>
                    <span className = {styles.rowLabel}>License</span>
                    <span className = {styles.metaValue}>{APP_INFO.license}</span>
                </div>

                <div className = {styles.row}>
                    <span className = {styles.rowLabel}>Website</span>
                    <a
                        className = {styles.metaLink}
                        href = {APP_INFO.website}
                        target = "_blank"
                        rel = "noopener noreferrer"
                    >
                        {formatLinkLabel(APP_INFO.website)}
                    </a>
                </div>

                <div className = {styles.row}>
                    <span className = {styles.rowLabel}>Repository</span>
                    <a
                        className = {styles.metaLink}
                        href = {APP_INFO.repository}
                        target = "_blank"
                        rel = "noopener noreferrer"
                    >
                        {formatLinkLabel(APP_INFO.repository)}
                    </a>
                </div>

                <div className = {styles.row}>
                    <span className = {styles.rowLabel}>Issues &amp; feedback</span>
                    <a
                        className = {styles.metaLink}
                        href = {APP_INFO.issuesUrl}
                        target = "_blank"
                        rel = "noopener noreferrer"
                    >
                        {formatLinkLabel(APP_INFO.issuesUrl)}
                    </a>
                </div>
            </div>
        </div>
    )
}
