export function mountSystem(panel,lang){
 const ru=lang==='ru', t=(a,b)=>ru?a:b, api=window.__TAURI__?.core;
 const el=(tag,text)=>{const n=document.createElement(tag);n.textContent=text;return n};
 const status=el('p',''), refresh=el('button',t('Обновить','Refresh')), body=el('div','');
 panel.append(status,refresh,body);
 const demo={os:'Windows · Demo',cpu:24,cores:12,memory:34359738368,used:12884901888,disks:[{name:'C:',total:512000000000,available:128000000000}],process_count:3,processes:[{pid:100,name:'Demo editor',memory:536870912,cpu:5},{pid:101,name:'Demo browser',memory:1073741824,cpu:8},{pid:102,name:'Demo shell',memory:134217728,cpu:1}]};
 const gb=n=>(n/1073741824).toFixed(1)+' GiB';
 let disposed=false;
 function metric(name,value,percent){const box=el('section','');box.className='metric';box.append(el('p',name),el('h2',value));if(Number.isFinite(percent)){const bar=document.createElement('progress');bar.max=100;bar.value=Math.max(0,Math.min(100,percent));bar.setAttribute('aria-label',name);box.append(bar)}return box}
 async function load(){refresh.disabled=true;status.textContent=t('Загрузка…','Loading…');try{const s=api?await api.invoke('system_snapshot'):demo;if(disposed)return;status.textContent=api?s.os:t('Демонстрационные данные · не данные устройства','Sample data · not your device');body.replaceChildren();const grid=el('div','');grid.className='cards';grid.append(metric('CPU',s.cpu.toFixed(1)+'%',s.cpu),metric('RAM',gb(s.used)+' / '+gb(s.memory),s.memory?100*s.used/s.memory:0),metric(t('Логические ядра','Logical cores'),String(s.cores)),metric(t('Процессы','Processes'),String(s.process_count)));body.append(grid,el('h2',t('Накопители','Drives')));for(const d of s.disks)body.append(metric(d.name,gb(d.available)+' / '+gb(d.total),d.total?100*(d.total-d.available)/d.total:0));body.append(el('h2',t('Процессы по памяти','Processes by memory')));const table=el('table','');for(const p of s.processes){const row=el('tr','');for(const v of [p.pid,p.name,gb(p.memory),p.cpu.toFixed(1)+'%'])row.append(el('td',String(v)));table.append(row)}body.append(table)}catch(e){if(!disposed)status.textContent=String(e)}finally{refresh.disabled=false}}
 refresh.onclick=load;load();return()=>{disposed=true};
}
