// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
import { useState } from "react"

// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "../SettingsModal.module.css"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { APP_INFO } from "../../../../config/app.ts"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
interface GeneralSectionProps {
    showSplash: boolean
    onShowSplashChange: (show: boolean) => void
    onResetAllSettings: () => void
}

// GENERAL SECTION ---------------------------------------------------------------------------------------------------------------------------------|
export default function GeneralSection({
    showSplash,
    onShowSplashChange,
    onResetAllSettings
}: GeneralSectionProps) {
    const [confirmingReset, setConfirmingReset] = useState(false)

    return (
        <div className = {styles.section}>
            <div className = {styles.sectionHeader}>
                <h3 className = {styles.sectionTitle}>General</h3>
                <p className = {styles.sectionSubtitle}>
                    Startup behavior and application reset preferences.
                </p>
            </div>

            <div className = {styles.group}>
                <div className = {[styles.row, styles.rowFirst].join(" ")}>
                    <div className = {styles.rowInfo}>
                        <span className = {styles.rowLabel}>Show splash screen on launch</span>
                        <span className = {styles.rowDescription}>
                            Play the startup emblem transition when opening {APP_INFO.name}.
                        </span>
                    </div>

                    <button
                        type = "button"
                        role = "switch"
                        aria-checked = {showSplash}
                        aria-label = "Show splash screen on launch"
                        className = {[
                            styles.switch,
                            showSplash ? styles.switchChecked : ""
                        ].filter(Boolean).join(" ")}
                        onClick = {() => onShowSplashChange(!showSplash)}
                    >
                        <span className = {styles.switchThumb} />
                    </button>
                </div>

                <div className = {styles.rowBlock}>
                    <div className = {styles.rowInline}>
                        <div className = {styles.rowInfo}>
                            <span className = {styles.rowLabel}>Reset settings</span>
                            <span className = {styles.rowDescription}>
                                Resets the application appearance, startup, and layout settings to default.
                            </span>
                        </div>

                        <div className = {styles.actionGroup}>
                            {confirmingReset ? (
                                <>
                                    <button
                                        type = "button"
                                        className = {styles.button}
                                        onClick = {() => setConfirmingReset(false)}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type = "button"
                                        className = {[styles.button, styles.buttonDanger].join(" ")}
                                        onClick = {() => {
                                            onResetAllSettings()
                                            setConfirmingReset(false)
                                        }}
                                    >
                                        Confirm reset
                                    </button>
                                </>
                            ) : (
                                <button
                                    type = "button"
                                    className = {styles.button}
                                    onClick = {() => setConfirmingReset(true)}
                                >
                                    Reset settings
                                </button>
                            )}
                        </div>
                    </div>

                    {confirmingReset && (
                        <p className = {styles.confirmNotice} role = "note">
                            This resets the application appearance, startup, and sidebar layout settings to default.
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}
