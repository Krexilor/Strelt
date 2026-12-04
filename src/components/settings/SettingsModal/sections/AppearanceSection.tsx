// STYLES ------------------------------------------------------------------------------------------------------------------------------------------|
import styles from "../SettingsModal.module.css"

// CONFIG ------------------------------------------------------------------------------------------------------------------------------------------|
import { THEMES } from "../../../../config/themes.ts"
import type { ThemeId } from "../../../../config/themes.ts"
import type { CodeFontSize, UiScale } from "../../../../config/settings.ts"
import { CODE_FONT_SIZE_OPTIONS, UI_SCALE_OPTIONS } from "../../../../config/settings.ts"

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const SWATCH_CLASS_BY_THEME: Record<ThemeId, string> = {
    nocturne: styles.swatchNocturne,
    obsidian: styles.swatchObsidian,
    verdant: styles.swatchVerdant,
    dusk: styles.swatchDusk,
    ember: styles.swatchEmber
}

const PREVIEW_SNIPPET = "{\n  \"name\": \"Strelt\",\n  \"offline\": true\n}"

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
interface AppearanceSectionProps {
    theme: ThemeId
    onThemeChange: (theme: ThemeId) => void
    uiScale: UiScale
    onUiScaleChange: (scale: UiScale) => void
    codeFontSize: CodeFontSize
    onCodeFontSizeChange: (size: CodeFontSize) => void
}

// APPEARANCE SECTION -----------------------------------------------------------------------------------------------------------------------------|
export default function AppearanceSection({
    theme,
    onThemeChange,
    uiScale,
    onUiScaleChange,
    codeFontSize,
    onCodeFontSizeChange
}: AppearanceSectionProps) {
    return (
        <div className = {styles.section}>
            <div className = {styles.sectionHeader}>
                <h3 className = {styles.sectionTitle}>Appearance</h3>
                <p className = {styles.sectionSubtitle}>
                    Customize dark palette, interface scale, and monospace sizing.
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

            <div className = {styles.group}>
                <div className = {[styles.row, styles.rowFirst].join(" ")}>
                    <div className = {styles.rowInfo}>
                        <span className = {styles.rowLabel}>Code font size</span>
                        <span className = {styles.rowDescription}>
                            Monospace font size for code input and output areas.
                        </span>
                    </div>

                    <div className = {styles.segmented} role = "radiogroup" aria-label = "Code font size">
                        {CODE_FONT_SIZE_OPTIONS.map((size) => {
                            const isSelected = codeFontSize === size

                            return (
                                <button
                                    key = {size}
                                    type = "button"
                                    role = "radio"
                                    aria-checked = {isSelected}
                                    className = {[
                                        styles.segmentButton,
                                        isSelected ? styles.segmentButtonActive : ""
                                    ].filter(Boolean).join(" ")}
                                    onClick = {() => onCodeFontSizeChange(size)}
                                >
                                    {size}px
                                </button>
                            )
                        })}
                    </div>
                </div>

                <pre className = {styles.codePreview}>{PREVIEW_SNIPPET}</pre>
            </div>
        </div>
    )
}
