#[derive(serde::Serialize)]
pub struct Adapter { name:String, received:u64, transmitted:u64, addresses:Vec<String> }
#[tauri::command]
pub async fn network_snapshot()->Result<Vec<Adapter>,String>{
 tauri::async_runtime::spawn_blocking(||{
 let networks=sysinfo::Networks::new_with_refreshed_list();
 networks.iter().map(|(name,n)|Adapter{name:name.clone(),received:n.total_received(),transmitted:n.total_transmitted(),addresses:n.ip_networks().iter().map(|ip|ip.to_string()).collect()}).collect()
 }).await.map_err(|e|e.to_string())
}
