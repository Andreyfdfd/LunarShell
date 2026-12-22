export function mountFiles(panel,lang){
 const ru=lang==='ru',t=(a,b)=>ru?a:b,api=window.__TAURI__?.core;
 const make=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e};
 const status=make('p',''),up=make('button',t('Назад','Up')),home=make('button',t('Домой','Home')),search=make('input',''),list=make('div','');
 search.placeholder=t('Поиск в папке','Search folder');search.setAttribute('aria-label',search.placeholder);
 const toolbar=make('div','');toolbar.className='module-toolbar';toolbar.append(home,up,search);list.className='file-list';panel.classList.add('files-panel');panel.append(status,toolbar,list);let current=null,disposed=false,request=0;
 const sample={'Demo':[{name:'Documents',directory:true,size:0},{name:'Music',directory:true,size:0},{name:'README.txt',directory:false,size:1024}],'Demo/Documents':[{name:'Notes.txt',directory:false,size:2048}],'Demo/Music':[{name:'Sample.mp3',directory:false,size:4194304}]};
 function render(){list.replaceChildren();if(!current)return;up.disabled=!current.parent;const entries=current.entries.filter(e=>e.name.toLowerCase().includes(search.value.toLowerCase()));if(!entries.length)list.append(make('p',t('Нет элементов','No items')));for(const e of entries){const row=make('div','');row.className='file-row';if(e.directory){const b=make('button','▸ '+e.name);b.onclick=()=>load(current.path+(api?'\\':'/')+e.name);row.append(b)}else row.append(make('span',e.name),make('span',e.size.toLocaleString()+' B'));list.append(row)}}
 async function load(path=null){const id=++request;status.textContent=t('Загрузка…','Loading…');try{let data;if(api)data=await api.invoke('file_list',{path});else{const p=path||'Demo';data={path:p,parent:p==='Demo'?null:'Demo',entries:sample[p]||[],truncated:false}}if(disposed||id!==request)return;current=data;status.textContent=(api?'':t('Демо · ','Demo · '))+data.path+(data.truncated?t(' · список ограничен',' · truncated'):'');search.value='';render()}catch(e){if(!disposed&&id===request)status.textContent=String(e)}}
 home.onclick=()=>load();up.onclick=()=>{if(current?.parent)load(current.parent)};search.oninput=render;load();return()=>{disposed=true};
}
