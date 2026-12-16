import {mountAI} from './ai.js';
import {mountNetwork} from './network.js';
import {mountFiles} from './files.js';
import {mountSystem} from './system.js';
import {mountTerminal} from './terminal.js';
let disposeTerminal=()=>{};
const pages=['home','terminal','system','files','network','ai','tools','ecosystem','settings'];
const words={
ru:{home:'Главная',terminal:'Терминал',system:'Система',files:'Файлы',network:'Сеть',ai:'Локальный ИИ',tools:'Инструменты',ecosystem:'Экосистема',settings:'Настройки',welcome:'Твоё пространство.',subtitle:'Твои инструменты. Единая рабочая среда Lunar.',pending:'Подключение системного модуля запланировано. Функция пока недоступна.',status:'Графический каркас · системный доступ отключён',language:'Язык интерфейса'},
en:{home:'Home',terminal:'Terminal',system:'System',files:'Files',network:'Network',ai:'Local AI',tools:'Tools',ecosystem:'Ecosystem',settings:'Settings',welcome:'Your space.',subtitle:'Your tools. One Lunar workspace.',pending:'System integration is planned. This feature is not available yet.',status:'Interface foundation · system access disabled',language:'Interface language'}};
let lang='ru',page='home';
const nav=document.querySelector('#nav'),main=document.querySelector('#main');
function node(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function go(id){if(!pages.includes(id))return;page=id;render();main.focus()}
function button(id){const b=node('button',words[lang][id]);b.type='button';b.addEventListener('click',()=>go(id));return b}
function render(){disposeTerminal();disposeTerminal=()=>{};const t=words[lang];document.documentElement.lang=lang;nav.replaceChildren();for(const id of pages){const b=button(id);if(id===page)b.setAttribute('aria-current','page');nav.append(b)}main.replaceChildren();document.querySelector('#status').textContent=t.status;document.querySelector('#language').textContent=lang==='ru'?'EN':'RU';
if(page==='home'){const hero=node('section',null,'hero');const moon=node('span','☾','moon');moon.setAttribute('aria-hidden','true');hero.append(moon,node('h1',t.welcome),node('p',t.subtitle));main.append(hero);const cards=node('section',null,'cards');for(const id of ['terminal','system','files','tools','ecosystem','ai'])cards.append(button(id));main.append(cards);return}
main.append(node('h1',t[page]));const panel=node('section',null,'panel');if(page==='terminal'){disposeTerminal=mountTerminal(panel,lang)}else if(page==='system'){disposeTerminal=mountSystem(panel,lang)}else if(page==='files'){disposeTerminal=mountFiles(panel,lang)}else if(page==='network'){disposeTerminal=mountNetwork(panel,lang)}else if(page==='ai'){disposeTerminal=mountAI(panel,lang)}else if(page==='ecosystem'){for(const name of ['Lunar Shell','Music Local','Lunar Downloader','Lunar Converter','Lunar Books','Lunar Web'])panel.append(node('p',name))}else if(page==='settings'){const b=node('button',t.language+': '+lang.toUpperCase());b.addEventListener('click',toggle);panel.append(b)}else{panel.append(node('p',t.pending))}main.append(panel)}
function toggle(){lang=lang==='ru'?'en':'ru';render()}
document.querySelector('#language').addEventListener('click',toggle);render();

if(window.__TAURI__?.core?.invoke){window.__TAURI__.core.invoke('native_status').then(s=>{const el=document.querySelector('#status');el.title=s.platform+' · '+s.version;}).catch(()=>{document.querySelector('#status').title='Native status unavailable';});}
