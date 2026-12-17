import {mountTools} from './tools.js';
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
let lang='ru',page='home',motion=true,stopWave=()=>{};
try{const saved=JSON.parse(localStorage.getItem('lunar-appearance')||'{}');if(['ru','en'].includes(saved.lang))lang=saved.lang;motion=saved.motion!==false}catch{}
function saveAppearance(){try{localStorage.setItem('lunar-appearance',JSON.stringify({lang,motion}))}catch{}}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function applyMotion(){document.documentElement.classList.toggle('no-motion',!motion)}
applyMotion();
const descriptions={ru:{terminal:'Командная строка PowerShell',system:'Ресурсы и процессы',files:'Навигация по папкам',network:'Сетевые интерфейсы',ai:'Локальные модели',tools:'Команды и утилиты',ecosystem:'Приложения Lunar'},en:{terminal:'PowerShell command line',system:'Resources and processes',files:'Browse folders',network:'Network interfaces',ai:'Local models',tools:'Commands and utilities',ecosystem:'Lunar applications'}};
const nav=document.querySelector('#nav'),main=document.querySelector('#main');
function node(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function go(id){if(!pages.includes(id)||id===page)return;page=id;render();main.focus()}
const icons={"home":"M3 10 12 3 21 10 V21 H15 V14 H9 V21 H3 Z","terminal":"M3 5 H21 V19 H3 Z M7 9 L11 12 7 15 M13 15 H17","system":"M3 12 H7 L10 5 14 19 17 12 H21","files":"M3 6 H10 L12 8 H21 V19 H3 Z","network":"M3 8 Q12 0 21 8 M6 12 Q12 6 18 12 M9 16 Q12 13 15 16 M12 20 H12.1","ai":"M12 3 L14 9 21 12 14 15 12 21 10 15 3 12 10 9 Z","tools":"M4 20 L14 10 M13 4 L16 7 20 3 Q23 10 16 13 L7 22 Z","ecosystem":"M3 3 H10 V10 H3 Z M14 3 H21 V10 H14 Z M3 14 H10 V21 H3 Z M14 14 H21 V21 H14 Z","settings":"M4 6 H20 M4 12 H20 M4 18 H20 M8 3 V9 M16 9 V15 M10 15 V21"};
const ns='http://www.w3.org/2000/svg';
function svg(cls,view){const e=document.createElementNS(ns,'svg');e.setAttribute('class',cls);e.setAttribute('viewBox',view);e.setAttribute('aria-hidden','true');return e}
function path(d){const e=document.createElementNS(ns,'path');e.setAttribute('d',d);return e}
function glyph(id){const e=svg('nav-icon','0 0 24 24');e.setAttribute('fill','none');e.setAttribute('stroke','currentColor');e.setAttribute('stroke-width','1.6');e.setAttribute('stroke-linecap','round');e.setAttribute('stroke-linejoin','round');e.append(path(icons[id]));return e}
function heroArt(){const moon=svg('moon','0 0 100 100');const m=path('M69 8 A44 44 0 1 0 89 78 A43 43 0 0 1 69 8 Z');m.setAttribute('fill','currentColor');moon.append(m);const wave=svg('wave','0 0 900 100');wave.setAttribute('preserveAspectRatio','none');for(let i=0;i<19;i++){let d='';for(let x=0;x<=900;x+=9){const y=38+i*3+Math.sin(x/110+i*.075)*17+Math.sin(x/57+i*.04)*6;d+=(x?' L':'M')+x+' '+y.toFixed(2)}wave.append(path(d))}return [moon,wave]}
function button(id){const b=node('button',words[lang][id]);b.type='button';b.prepend(glyph(id));b.addEventListener('click',()=>go(id));return b}
function render(){stopWave();stopWave=()=>{};disposeTerminal();disposeTerminal=()=>{};const t=words[lang];document.documentElement.lang=lang;nav.replaceChildren();for(const id of pages){const b=button(id);if(id===page)b.setAttribute('aria-current','page');nav.append(b)}main.replaceChildren();main.scrollTop=0;document.querySelector('#status').textContent=window.__TAURI__?.core?.invoke?(lang==='ru'?'Lunar Shell · Windows · Alpha':'Lunar Shell · Windows · Alpha'):(lang==='ru'?'Lunar Shell · Демонстрация':'Lunar Shell · Preview');document.querySelector('#language').textContent=lang==='ru'?'EN':'RU';
if(page==='home'){const hero=node('section',null,'hero');hero.append(...heroArt(),node('h1',t.welcome),node('p',t.subtitle));main.append(hero);stopWave=animateWave(hero);const heading=node('h2',lang==='ru'?'Быстрый доступ':'Quick access','section-title');main.append(heading);const cards=node('section',null,'cards');for(const id of ['terminal','system','files','network','ai','tools','ecosystem']){const b=button(id);b.append(node('span',descriptions[lang][id],'card-description'));cards.append(b)}main.append(cards);return}
main.append(node('h1',t[page]));const panel=node('section',null,'panel');if(page==='terminal'){disposeTerminal=mountTerminal(panel,lang)}else if(page==='system'){disposeTerminal=mountSystem(panel,lang)}else if(page==='files'){disposeTerminal=mountFiles(panel,lang)}else if(page==='network'){disposeTerminal=mountNetwork(panel,lang)}else if(page==='ai'){disposeTerminal=mountAI(panel,lang)}else if(page==='ecosystem'||page==='tools'){mountTools(panel,lang,page==='ecosystem')}else if(page==='settings'){const b=node('button',t.language+': '+lang.toUpperCase());b.addEventListener('click',toggle);const label=node('label',null,'appearance-option');const check=node('input');check.type='checkbox';check.checked=motion;check.addEventListener('change',()=>{motion=check.checked;applyMotion();saveAppearance()});label.append(check,node('span',lang==='ru'?'Анимации интерфейса':'Interface animations'));panel.append(b,label)}else{panel.append(node('p',t.pending))}main.append(panel)}
function toggle(){lang=lang==='ru'?'en':'ru';saveAppearance();render()}
document.querySelector('#language').addEventListener('click',toggle);render();

if(window.__TAURI__?.core?.invoke){window.__TAURI__.core.invoke('native_status').then(s=>{const el=document.querySelector('#status');el.title=s.platform+' · '+s.version;}).catch(()=>{document.querySelector('#status').title='Native status unavailable';});}

function animateWave(hero){
 const lines=[...hero.querySelectorAll('.wave path')];let frame=0,last=0,impulses=[],disposed=false;
 function draw(now){if(disposed)return;frame=0;if(!motion||reduced.matches||document.hidden)return;
 if(now-last>=32){last=now;impulses=impulses.filter(p=>now-p.t<880);
 for(let i=0;i<lines.length;i++){let d='';for(let x=0;x<=900;x+=9){let y=38+i*3+Math.sin(x/110+i*.075+now*.00045)*17+Math.sin(x/57+i*.04-now*.00025)*6;
 for(const p of impulses){const age=(now-p.t)/880;const distance=Math.abs(x-p.x);y+=Math.sin(distance/23-age*18)*Math.exp(-Math.pow((distance-age*480)/90,2))*12*(1-age)}
 d+=(x?' L':'M')+x+' '+y.toFixed(2)}lines[i].setAttribute('d',d)}}
 frame=requestAnimationFrame(draw)}
 function resume(){if(!frame&&!disposed&&motion&&!reduced.matches&&!document.hidden)frame=requestAnimationFrame(draw)}
 function click(e){if(!motion||reduced.matches)return;const rect=hero.getBoundingClientRect();impulses.push({x:(e.clientX-rect.left)/rect.width*900,t:performance.now()});impulses=impulses.slice(-3);resume()}
 hero.addEventListener('pointerdown',click);document.addEventListener('visibilitychange',resume);reduced.addEventListener('change',resume);resume();
 return ()=>{disposed=true;cancelAnimationFrame(frame);hero.removeEventListener('pointerdown',click);document.removeEventListener('visibilitychange',resume);reduced.removeEventListener('change',resume)}
}
