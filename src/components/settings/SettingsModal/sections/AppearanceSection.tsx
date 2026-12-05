// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "../SettingsModal.module.css"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { THEMES } from "../../../../config/themes.ts"
import type { ThemeId } from "../../../../config/themes.ts"
import type { UiScale } from "../../../../config/settings.ts"
import { UI_SCALE_OPTIONS } from "../../../../config/settings.ts"

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const SWATCH_CLASS_BY_THEME: Record<ThemeId, string> = {
    nocturne: styles.swatchNocturne,
    obsidian: styles.swatchObsidian,
    verdant: styles.swatchVerdant,
    dusk: styles.swatchDusk,
    ember: styles.swatchEmber
}

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
interface AppearanceSectionProps {
    theme: ThemeId
    onThemeChange: (theme: ThemeId) => void
    uiScale: UiScale
    onUiScaleChange: (scale: UiScale) => void
    reduceMotion: boolean
    onReduceMotionChange: (reduce: boolean) => void
}

// APPEARANCE SECTION -----------------------------------------------------------------------------------------------------------------------------|
export default function AppearanceSection({
    theme,
    onThemeChange,
    uiScale,
    onUiScaleChange,
    reduceMotion,
    onReduceMotionChange
}: AppearanceSectionProps) {
    return (
        <div className = {styles.section}>
            <div className = {styles.sectionHeader}>
                <h3 className = {styles.sectionTitle}>Appearance</h3>
                <p className = {styles.sectionSubtitle}>
                    Customize dark palette, interface scale, and animation motion.
                </p>
            </div>

            <div className = {styles.group}>
                <div className = {styles.rowInfo}>
                    <span className = {styles.rowLabel}>Theme</span>
                    <span className = {styles.rowDescription}>
                        Updates interface surfaces, accents, and the Strelt mark across the app.
                    </span>
                </div>

                <div className = {styles.themeGrid} role = "radiogroup" aria-label = "Theme">
                    {THEMES.map((option) => {
                        const isSelected = theme === option.id

                        return (
                            <button
                                key = {option.id}
                                type = "button"
                                role = "radio"
                                aria-checked = {isSelected}
                                className = {[
                                    styles.themeCard,
                                    isSelected ? styles.themeCardActive : ""
                                ].filter(Boolean).join(" ")}
                                onClick = {() => onThemeChange(option.id)}
                            >
                                <div
                                    className = {[
                                        styles.themeSwatch,
                                        SWATCH_CLASS_BY_THEME[option.id]
                                    ].join(" ")}
                                    aria-hidden = "true"
                                >
                                    <div className = {styles.swatchSidebar}>
                                        <span className = {styles.swatchMark} />
                                        <span className = {styles.swatchNavLine} />
                                        <span className = {styles.swatchNavLineShort} />
                                    </div>

                                    <div className = {styles.swatchWorkspace}>
                                        <span className = {styles.swatchBar} />
                                        <span className = {styles.swatchLine} />
                                    </div>
                                </div>

                                <div className = {styles.themeMeta}>
                                    <span className = {styles.themeName}>{option.label}</span>
                                    <span className = {styles.themeHint}>{option.description}</span>
                                </div>
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className = {styles.row}>
                <div className = {styles.rowInfo}>
                    <span className = {styles.rowLabel}>UI scale</span>
                    <span className = {styles.rowDescription}>
                        Adjust interface zoom across panels, text, and spacing.
                    </span>
                </div>

                <div className = {styles.segmented} role = "radiogroup" aria-label = "UI scale">
                    {UI_SCALE_OPTIONS.map((scale) => {
                        const isSelected = uiScale === scale

                        return (
                            <button
                                key = {scale}
                                type = "button"
                                role = "radio"
                                aria-checked = {isSelected}
                                className = {[
                                    styles.segmentButton,
                                    isSelected ? styles.segmentButtonActive : ""
                                ].filter(Boolean).join(" ")}
                                onClick = {() => onUiScaleChange(scale)}
                            >
                                {scale}%
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className = {styles.row}>
                <div className = {styles.rowInfo}>
                    <span className = {styles.rowLabel}>Reduce motion</span>
                    <span className = {styles.rowDescription}>
                        Minimize splash emblem flight, panel transitions, and reveal animations.
                    </span>
                </div>

                <button
                    type = "button"
                    role = "switch"
                    aria-checked = {reduceMotion}
                    aria-label = "Reduce motion"
                    className = {[
                        styles.switch,
                        reduceMotion ? styles.switchChecked : ""
                    ].filter(Boolean).join(" ")}
                    onClick = {() => onReduceMotionChange(!reduceMotion)}
                >
                    <span className = {styles.switchThumb} />
                </button>
            </div>
        </div>
    )
}
