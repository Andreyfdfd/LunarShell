export function mountTerminal(panel, lang) {
 const ru=lang==='ru', api=window.__TAURI__?.core;
 const invoke=api?.invoke?.bind(api);
 const label=(a,b)=>ru?a:b;
 const status=document.createElement('p'), output=document.createElement('pre'), input=document.createElement('input'), start=document.createElement('button'), close=document.createElement('button'), send=document.createElement('button');
 status.textContent=invoke?label('Локальная сессия закрыта','Local session closed'):label('Демо: команды не выполняются','Demo: commands are not executed');
 output.className='terminal-output'; output.setAttribute('aria-label',label('Вывод терминала','Terminal output')); output.tabIndex=0;
 input.placeholder=label('Введите команду','Enter command'); input.setAttribute('aria-label',input.placeholder); input.maxLength=1024;
 start.textContent=label('Открыть сессию','Open session'); close.textContent=label('Закрыть','Close'); send.textContent=label('Отправить','Send');
 let active=false, busy=false, timer, disposed=false; const decoder=new TextDecoder();
 function append(s){output.textContent=(output.textContent+s).slice(-65536);output.scrollTop=output.scrollHeight}
 function controls(){start.disabled=active||busy;close.disabled=!active||busy;input.disabled=!active||busy;send.disabled=!active||busy}
 async function poll(){if(!active||disposed)return;try{append(decoder.decode(Uint8Array.from(await invoke('terminal_read')),{stream:true}));}catch(e){append('\n'+String(e));active=false;controls()}if(active&&!disposed)timer=setTimeout(poll,100)}
 start.onclick=async()=>{busy=true;controls();try{if(invoke)await invoke('terminal_start');if(disposed){if(invoke)await invoke('terminal_close');return}active=true;output.textContent='';status.textContent=invoke?label('PowerShell · текстовый режим','PowerShell · text mode'):label('Демонстрационная сессия','Demo session');if(invoke)poll();else append('LUNAR DEMO > ')}catch(e){append(String(e))}finally{busy=false;controls()}};
 async function stop(){clearTimeout(timer);const was=active;active=false;controls();if(was&&invoke)try{await invoke('terminal_close')}catch(e){append(String(e))}}
 close.onclick=stop;
 async function submit(){if(!active||busy)return;const value=input.value;input.value='';busy=true;controls();try{if(invoke){await invoke('terminal_write',{data:value+'\r'})}else{append(value+'\n');switch(value.trim().toLowerCase()){case 'help':append('help, status, clear\n');break;case 'status':append('Lunar Shell · browser demo · no system access\n');break;case 'clear':output.textContent='';break;default:append(label('Команда не выполнялась.','Command was not executed.')+'\n')}append('LUNAR DEMO > ')}}catch(e){append(String(e))}finally{busy=false;controls();input.focus()}}
 send.onclick=submit;input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();submit()}};
 const toolbar=document.createElement('div'),composer=document.createElement('div');toolbar.className='module-toolbar';composer.className='terminal-composer';start.className='primary-control';send.className='primary-control';toolbar.append(status,start,close);composer.append(input,send);panel.classList.add('terminal-panel');panel.append(toolbar,output,composer);controls();
 return ()=>{disposed=true;void stop()};
}
