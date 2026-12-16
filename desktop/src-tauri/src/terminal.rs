use portable_pty::{native_pty_system, CommandBuilder, MasterPty, PtySize, Child};
use std::{io::{Read, Write}, sync::{Arc, Mutex}, collections::VecDeque};
const LIMIT: usize = 256 * 1024;
struct Session {
    master: Box<dyn MasterPty + Send>,
    child: Box<dyn Child + Send + Sync>,
    writer: Box<dyn Write + Send>,
    output: Arc<Mutex<VecDeque<u8>>>,
}
impl Drop for Session {
    fn drop(&mut self) { let _ = self.child.kill(); }
}
#[derive(Default)]
pub struct Terminal(Mutex<Option<Session>>);
#[tauri::command]
pub fn terminal_start(state: tauri::State<'_, Terminal>) -> Result<(), String> {
    let mut slot = state.0.lock().map_err(|e| e.to_string())?;
    if slot.is_some() { return Err("Session already open".into()); }
    let pair = native_pty_system().openpty(PtySize { rows: 24, cols: 80, pixel_width: 0, pixel_height: 0 }).map_err(|e| e.to_string())?;
    let program = std::env::var_os("ProgramFiles").ok_or("ProgramFiles unavailable")?;
    let exe = std::path::PathBuf::from(program).join("PowerShell/7/pwsh.exe");
    if !exe.is_file() { return Err("PowerShell 7 is not installed".into()); }
    let mut cmd = CommandBuilder::new(exe);
    cmd.arg("-NoLogo"); cmd.arg("-NoProfile");
    let mut reader = pair.master.try_clone_reader().map_err(|e| e.to_string())?;
    let writer = pair.master.take_writer().map_err(|e| e.to_string())?;
    let child = pair.slave.spawn_command(cmd).map_err(|e| e.to_string())?;
    drop(pair.slave);
    let output = Arc::new(Mutex::new(VecDeque::new()));
    let queue = output.clone();
    std::thread::spawn(move || {
        let mut buf = [0u8; 8192];
        while let Ok(n) = reader.read(&mut buf) {
            if n == 0 { break; }
            let Ok(mut q) = queue.lock() else { break; };
            q.extend(&buf[..n]);
            while q.len() > LIMIT { q.pop_front(); }
        }
    });
    *slot = Some(Session { master: pair.master, child, writer, output });
    Ok(())
}
#[tauri::command]
pub fn terminal_read(state: tauri::State<'_, Terminal>) -> Result<Vec<u8>, String> {
    let slot = state.0.lock().map_err(|e| e.to_string())?;
    let session = slot.as_ref().ok_or("No session")?;
    let mut q = session.output.lock().map_err(|e| e.to_string())?;
    Ok(q.drain(..).collect())
}
#[tauri::command]
pub fn terminal_write(state: tauri::State<'_, Terminal>, data: String) -> Result<(), String> {
    if data.len() > 4096 { return Err("Input too large".into()); }
    let mut slot = state.0.lock().map_err(|e| e.to_string())?;
    let s = slot.as_mut().ok_or("No session")?;
    s.writer.write_all(data.as_bytes()).map_err(|e| e.to_string())?;
    s.writer.flush().map_err(|e| e.to_string())
}
#[tauri::command]
pub fn terminal_resize(state: tauri::State<'_, Terminal>, rows: u16, cols: u16) -> Result<(), String> {
    if !(2..=300).contains(&rows) || !(2..=500).contains(&cols) { return Err("Invalid terminal size".into()); }
    let slot = state.0.lock().map_err(|e| e.to_string())?;
    slot.as_ref().ok_or("No session")?.master.resize(PtySize { rows, cols, pixel_width: 0, pixel_height: 0 }).map_err(|e| e.to_string())
}
#[tauri::command]
pub fn terminal_close(state: tauri::State<'_, Terminal>) -> Result<(), String> {
    let mut slot = state.0.lock().map_err(|e| e.to_string())?;
    if let Some(mut s) = slot.take() { s.child.kill().map_err(|e| e.to_string())?; }
    Ok(())
}
