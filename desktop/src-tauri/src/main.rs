#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
#[derive(serde::Serialize)]
struct NativeStatus {
    platform: &'static str,
    version: &'static str,
    terminal_ready: bool,
    ai_execution_enabled: bool,
}
#[tauri::command]
fn native_status() -> NativeStatus {
    NativeStatus { platform: std::env::consts::OS, version: env!("CARGO_PKG_VERSION"), terminal_ready: false, ai_execution_enabled: false }
}
fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![native_status])
        .run(tauri::generate_context!())
        .expect("Lunar native host failed");
}
