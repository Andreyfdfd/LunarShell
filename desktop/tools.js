import {catalog} from './catalog.js';
export function mountTools(panel,lang,ecosystem=false){
 const ru=lang==='ru',t=(a,b)=>ru?a:b;
 const make=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e};
 const search=make('input',''),list=make('div','');
 search.placeholder=t('Поиск','Search');search.setAttribute('aria-label',search.placeholder);
 list.className='catalog-grid';panel.classList.add('catalog-panel');panel.append(search,list);
 const git=[['git status','Состояние репозитория','Repository status'],['git diff','Просмотр изменений','Inspect changes'],['git log --oneline -10','Последние коммиты','Recent commits'],['git branch --list','Список веток','List branches']];
 const rows=ecosystem?catalog.products.map(p=>[p.name,t('Продукт Lunar','Lunar product')]):[...catalog.commands.map(c=>['lunar '+c.id,c[lang]]),...git.map(g=>[g[0],g[ru?1:2]]),['CAD/CAM',t('Интеграция запланирована','Integration planned')],['Backup',t('Интеграция запланирована','Integration planned')]];
 function render(){list.replaceChildren();for(const [name,desc] of rows.filter(r=>r.join(' ').toLowerCase().includes(search.value.toLowerCase()))){const card=make('section','');card.className='metric';card.append(make('h2',name),make('p',desc));list.append(card)}}
 search.oninput=render;render();
}
