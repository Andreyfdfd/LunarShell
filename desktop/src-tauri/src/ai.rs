use serde_json::{Value,json};
fn client()->Result<reqwest::Client,String>{
 reqwest::Client::builder().no_proxy().redirect(reqwest::redirect::Policy::none()).timeout(std::time::Duration::from_secs(60)).build().map_err(|e|e.to_string())
}
async fn bounded(mut response:reqwest::Response)->Result<Value,String>{
 response=response.error_for_status().map_err(|e|e.to_string())?;
 let mut bytes=Vec::new();
 while let Some(chunk)=response.chunk().await.map_err(|e|e.to_string())?{
 if bytes.len()+chunk.len()>2*1024*1024{return Err("Response too large".into())}
 bytes.extend_from_slice(&chunk);
 }
 serde_json::from_slice(&bytes).map_err(|e|e.to_string())
}
#[tauri::command]
pub async fn ai_models()->Result<Vec<String>,String>{
 let v=bounded(client()?.get("http://127.0.0.1:1234/v1/models").send().await.map_err(|e|e.to_string())?).await?;
 Ok(v["data"].as_array().ok_or("Invalid model list")?.iter().filter_map(|m|m["id"].as_str().map(str::to_owned)).take(100).collect())
}
#[tauri::command]
pub async fn ai_chat(model:String,prompt:String)->Result<String,String>{
 if model.is_empty()||model.len()>512||prompt.trim().is_empty()||prompt.len()>16000{return Err("Invalid model or prompt".into())}
 let v=bounded(client()?.post("http://127.0.0.1:1234/v1/chat/completions").json(&json!({"model":model,"messages":[{"role":"user","content":prompt}],"max_tokens":1024,"stream":false})).send().await.map_err(|e|e.to_string())?).await?;
 v["choices"][0]["message"]["content"].as_str().map(str::to_owned).ok_or("Invalid response".into())
}
