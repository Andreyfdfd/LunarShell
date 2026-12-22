export function mountNetwork(panel,lang){
 const ru=lang==='ru',t=(a,b)=>ru?a:b,api=window.__TAURI__?.core;
 const make=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e};
 const status=make('p',''),refresh=make('button',t('Обновить','Refresh')),list=make('div','');
 const toolbar=make('div','');toolbar.className='module-toolbar';toolbar.append(status,refresh);list.className='network-grid';panel.append(toolbar,list);let disposed=false;
 const demo=[{name:'Ethernet (Demo)',received:104857600,transmitted:20971520,addresses:['192.0.2.10/24']},{name:'Wi-Fi (Demo)',received:0,transmitted:0,addresses:[]}];
 async function load(){refresh.disabled=true;status.textContent=t('Загрузка…','Loading…');try{const rows=api?await api.invoke('network_snapshot'):demo;if(disposed)return;status.textContent=api?t('Локальные интерфейсы · доступ в интернет не проверялся','Local interfaces · internet reachability not tested'):t('Демонстрационные данные','Sample data');list.replaceChildren();for(const a of rows){const card=make('section','');card.className='metric';card.append(make('h2',a.name),make('p',a.addresses.join(', ')||t('Нет адресов','No addresses')),make('p',t('Получено: ','Received: ')+(a.received/1048576).toFixed(1)+' MiB'),make('p',t('Отправлено: ','Sent: ')+(a.transmitted/1048576).toFixed(1)+' MiB'));list.append(card)}}catch(e){if(!disposed)status.textContent=String(e)}finally{refresh.disabled=false}}
 refresh.onclick=load;load();return()=>{disposed=true};
}
