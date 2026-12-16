use std::{path::PathBuf,fs};
#[derive(serde::Serialize)]
pub struct Entry { name:String, directory:bool, size:u64 }
#[derive(serde::Serialize)]
pub struct Listing { path:String, parent:Option<String>, entries:Vec<Entry>, truncated:bool }
#[tauri::command]
pub async fn file_list(path:Option<String>)->Result<Listing,String>{
 tauri::async_runtime::spawn_blocking(move || {
 let home=std::env::var_os("USERPROFILE").ok_or("Home unavailable")?;
 let root=fs::canonicalize(PathBuf::from(home)).map_err(|e|e.to_string())?;
 let target=fs::canonicalize(path.map(PathBuf::from).unwrap_or_else(||root.clone())).map_err(|e|e.to_string())?;
 if !target.starts_with(&root){return Err("Outside user home".into())}
 let mut entries=Vec::new();let mut truncated=false;
 for item in fs::read_dir(&target).map_err(|e|e.to_string())?.take(2001){
 if entries.len()>=2000{truncated=true;break}
 let item=item.map_err(|e|e.to_string())?;
 let meta=fs::symlink_metadata(item.path()).map_err(|e|e.to_string())?;
 if meta.file_type().is_symlink(){continue}
 #[cfg(windows)] {use std::os::windows::fs::MetadataExt;if meta.file_attributes() & 0x400 != 0 {continue}}
 let Some(name)=item.file_name().into_string().ok() else {continue};
 entries.push(Entry{name,directory:meta.is_dir(),size:meta.len()});
 }
 entries.sort_by(|a,b|b.directory.cmp(&a.directory).then_with(||a.name.to_lowercase().cmp(&b.name.to_lowercase())));
 let parent=target.parent().filter(|p|p.starts_with(&root)).map(|p|p.to_string_lossy().into_owned());
 Ok(Listing{path:target.to_string_lossy().into_owned(),parent,entries,truncated})
 }).await.map_err(|e|e.to_string())?
}
