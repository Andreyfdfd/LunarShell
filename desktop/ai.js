export function mountAI(panel,lang){
 const ru=lang==='ru',t=(a,b)=>ru?a:b,api=window.__TAURI__?.core;
 const make=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e};
 const status=make('p',api?t('Запустите локальный сервер LM Studio на порту 1234.','Start the local LM Studio server on port 1234.'):t('Демо · реальная модель не подключена','Demo · no real model connected'));
 const connect=make('button',t('Найти модели','Find models')),models=make('select',''),prompt=make('textarea',''),send=make('button',t('Отправить','Send')),answer=make('pre','');
 models.setAttribute('aria-label',t('Модель','Model'));prompt.setAttribute('aria-label',t('Сообщение','Message'));prompt.maxLength=4000;prompt.rows=4;answer.className='terminal-output';send.disabled=true;
 panel.append(status,connect,models,prompt,send,answer);let disposed=false;
 connect.onclick=async()=>{connect.disabled=true;send.disabled=true;models.replaceChildren();try{const ids=api?await api.invoke('ai_models'):['Lunar Demo'];if(disposed)return;for(const id of ids){const option=make('option',id);option.value=id;models.append(option)}status.textContent=ids.length?t('Модели найдены','Models found'):t('Нет моделей','No models');send.disabled=!ids.length}catch(e){status.textContent=String(e)}finally{connect.disabled=false}};
 send.onclick=async()=>{if(!prompt.value.trim())return;send.disabled=true;connect.disabled=true;answer.textContent=t('Ожидание…','Waiting…');try{const result=api?await api.invoke('ai_chat',{model:models.value,prompt:prompt.value}):t('Это демонстрационный ответ. Запрос не отправлен модели.','This is a sample response. No model request was sent.');if(!disposed)answer.textContent=result}catch(e){if(!disposed)answer.textContent=String(e)}finally{send.disabled=false;connect.disabled=false}};
 return()=>{disposed=true};
}
