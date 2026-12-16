use sysinfo::{System, Disks};
#[derive(serde::Serialize)]
pub struct ProcessRow { pid: u32, name: String, memory: u64, cpu: f32 }
#[derive(serde::Serialize)]
pub struct DiskRow { name: String, total: u64, available: u64 }
#[derive(serde::Serialize)]
pub struct Snapshot { os: String, cpu: f32, cores: usize, memory: u64, used: u64, disks: Vec<DiskRow>, processes: Vec<ProcessRow>, process_count: usize }
#[tauri::command]
pub async fn system_snapshot() -> Result<Snapshot,String> {
    tauri::async_runtime::spawn_blocking(|| {
        let mut s = System::new_all();
        std::thread::sleep(sysinfo::MINIMUM_CPU_UPDATE_INTERVAL);
        s.refresh_all();
        let mut processes: Vec<_> = s.processes().iter().map(|(pid,p)| ProcessRow {pid:pid.as_u32(),name:p.name().to_string_lossy().into_owned(),memory:p.memory(),cpu:p.cpu_usage()}).collect();
        let process_count=processes.len();
        processes.sort_by(|a,b| b.memory.cmp(&a.memory));
        processes.truncate(30);
        let disks=Disks::new_with_refreshed_list().list().iter().map(|d| DiskRow {name:d.mount_point().to_string_lossy().into_owned(),total:d.total_space(),available:d.available_space()}).collect();
        Snapshot {os:System::long_os_version().unwrap_or_default(),cpu:s.global_cpu_usage(),cores:s.cpus().len(),memory:s.total_memory(),used:s.used_memory(),disks,processes,process_count}
    }).await.map_err(|e|e.to_string())
}
