#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
mod terminal;
mod system;
mod files;
mod network;
mod ai;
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
        .manage(terminal::Terminal::default())
        .invoke_handler(tauri::generate_handler![native_status, system::system_snapshot, files::file_list, network::network_snapshot, ai::ai_models, ai::ai_chat, terminal::terminal_start, terminal::terminal_read, terminal::terminal_write, terminal::terminal_resize, terminal::terminal_close])
        .run(tauri::generate_context!())
        .expect("Lunar native host failed");
}
