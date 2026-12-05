// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
use std::fs;
use std::io::Write;
use std::path::{Path, PathBuf};
use std::sync::{Mutex, MutexGuard};

use serde::{Deserialize, Serialize};
use tauri::State;

// CONSTANTS ---------------------------------------------------------------------------------------------------------------------------------------|
const SETTINGS_FILE: &str = "settings.json";
const SCHEMA_VERSION: u32 = 1;
const UI_SCALES: [u32; 4] = [90, 100, 110, 125];
const SIDEBAR_WIDTH_MIN: u32 = 180;
const SIDEBAR_WIDTH_MAX: u32 = 420;
const THEME_ID_MAX_LEN: usize = 32;

// TYPES -------------------------------------------------------------------------------------------------------------------------------------------|
// Missing fields fall back to Default and unknown fields are ignored, so older and newer files both load
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", default)]
pub struct Settings {
    pub version: u32,
    pub theme: String,
    pub ui_scale: u32,
    pub reduce_motion: bool,
    pub show_splash: bool,
    pub sidebar_width: u32,
    pub sidebar_collapsed: bool,
}

impl Default for Settings {
    fn default() -> Self {
        Self {
            version: SCHEMA_VERSION,
            theme: "nocturne".to_string(),
            ui_scale: 100,
            reduce_motion: false,
            show_splash: true,
            sidebar_width: 240,
            sidebar_collapsed: false,
        }
    }
}

// Every field is optional so the frontend can send only what changed
#[derive(Debug, Default, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SettingsPatch {
    pub theme: Option<String>,
    pub ui_scale: Option<u32>,
    pub reduce_motion: Option<bool>,
    pub show_splash: Option<bool>,
    pub sidebar_width: Option<u32>,
    pub sidebar_collapsed: Option<bool>,
}

// VALIDATION --------------------------------------------------------------------------------------------------------------------------------------|
fn is_valid_theme_id(value: &str) -> bool {
    !value.is_empty()
        && value.len() <= THEME_ID_MAX_LEN
        && value
            .chars()
            .all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-')
}

impl Settings {
    fn sanitized(mut self) -> Self {
        let defaults = Settings::default();

        if !is_valid_theme_id(&self.theme) {
            self.theme = defaults.theme;
        }
        if !UI_SCALES.contains(&self.ui_scale) {
            self.ui_scale = defaults.ui_scale;
        }
        self.sidebar_width = self.sidebar_width.clamp(SIDEBAR_WIDTH_MIN, SIDEBAR_WIDTH_MAX);
        self.version = SCHEMA_VERSION;
        self
    }

    fn apply(&mut self, patch: SettingsPatch) {
        if let Some(value) = patch.theme {
            self.theme = value;
        }
        if let Some(value) = patch.ui_scale {
            self.ui_scale = value;
        }
        if let Some(value) = patch.reduce_motion {
            self.reduce_motion = value;
        }
        if let Some(value) = patch.show_splash {
            self.show_splash = value;
        }
        if let Some(value) = patch.sidebar_width {
            self.sidebar_width = value;
        }
        if let Some(value) = patch.sidebar_collapsed {
            self.sidebar_collapsed = value;
        }
    }
}

// PERSISTENCE -------------------------------------------------------------------------------------------------------------------------------------|
fn read_settings(path: &Path) -> Settings {
    // A missing file is the normal first-run case
    let raw = match fs::read_to_string(path) {
        Ok(raw) => raw,
        Err(_) => return Settings::default(),
    };

    match serde_json::from_str::<Settings>(&raw) {
        Ok(settings) => settings.sanitized(),
        Err(error) => {
            eprintln!("settings: could not parse {}: {error}", path.display());
            let _ = fs::rename(path, path.with_extension("json.bak"));
            Settings::default()
        }
    }
}

// Write to a temp file and rename it over the target so a crash never leaves a half-written file
fn write_atomic(path: &Path, settings: &Settings) -> Result<(), String> {
    let dir = path.parent().ok_or("settings path has no parent directory")?;
    fs::create_dir_all(dir).map_err(|error| error.to_string())?;

    let json = serde_json::to_string_pretty(settings).map_err(|error| error.to_string())?;
    let temp = path.with_extension("json.tmp");

    let mut file = fs::File::create(&temp).map_err(|error| error.to_string())?;
    file.write_all(json.as_bytes()).map_err(|error| error.to_string())?;
    file.sync_all().map_err(|error| error.to_string())?;
    drop(file);

    fs::rename(&temp, path).map_err(|error| error.to_string())
}

// STORE -------------------------------------------------------------------------------------------------------------------------------------------|
pub struct SettingsStore {
    path: PathBuf,
    current: Mutex<Settings>,
}

impl SettingsStore {
    pub fn load(dir: PathBuf) -> Self {
        let path = dir.join(SETTINGS_FILE);
        let current = Mutex::new(read_settings(&path));
        Self { path, current }
    }

    fn lock(&self) -> MutexGuard<'_, Settings> {
        self.current.lock().unwrap_or_else(|poisoned| poisoned.into_inner())
    }

    fn snapshot(&self) -> Settings {
        self.lock().clone()
    }

    // The in-memory value changes only after the file was written successfully
    fn update(&self, patch: SettingsPatch) -> Result<Settings, String> {
        let mut guard = self.lock();

        let mut next = guard.clone();
        next.apply(patch);
        let next = next.sanitized();

        write_atomic(&self.path, &next)?;
        *guard = next.clone();
        Ok(next)
    }

    fn reset(&self) -> Result<Settings, String> {
        let mut guard = self.lock();

        let next = Settings::default();
        write_atomic(&self.path, &next)?;
        *guard = next.clone();
        Ok(next)
    }
}

// COMMANDS ----------------------------------------------------------------------------------------------------------------------------------------|
#[tauri::command]
pub fn get_settings(store: State<'_, SettingsStore>) -> Settings {
    store.snapshot()
}

#[tauri::command(async)]
pub fn update_settings(store: State<'_, SettingsStore>, patch: SettingsPatch) -> Result<Settings, String> {
    store.update(patch)
}

#[tauri::command(async)]
pub fn reset_settings(store: State<'_, SettingsStore>) -> Result<Settings, String> {
    store.reset()
}
