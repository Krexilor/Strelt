// MODULES -----------------------------------------------------------------------------------------------------------------------------------------|
mod settings;

// LIBRARIES ---------------------------------------------------------------------------------------------------------------------------------------|
use tauri::Manager;

use settings::SettingsStore;

// APPLICATION -------------------------------------------------------------------------------------------------------------------------------------|
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let dir = app.path().app_config_dir()?;
            app.manage(SettingsStore::load(dir));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            settings::get_settings,
            settings::update_settings,
            settings::reset_settings
        ])
        .run(tauri::generate_context!())
        .expect("error while running Strelt");
}
