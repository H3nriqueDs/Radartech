import {products} from './catalog-data.js';

const phone = document.querySelector('#rt-device');
const grid = document.querySelector('#rt-apps');
const drawerGrid = document.querySelector('#rt-drawer-grid');
const drawer = document.querySelector('#rt-app-drawer');
const panel = document.querySelector('#rt-phone-panel');
const title = document.querySelector('#rt-panel-title');
const body = document.querySelector('#rt-panel-body');
const link = document.querySelector('#rt-panel-link');
const kicker = document.querySelector('#rt-panel-kicker');
const island = document.querySelector('#rt-island');
const swipe = document.querySelector('#rt-swipe');
const homeParts = phone.querySelectorAll('.rt-phone-main,.rt-phone-dock');
const socialURLs = {instagram:'https://www.instagram.com/radartech.shop/',facebook:'https://www.facebook.com/share/1KsPDokSNo/'};
const rows = [
  ['Produtos','radar','#1265ba','◉'],['Ofertas','ofertas','#096579','✦'],['Cupons','cupons','#5933ad','%'],
  ['Instagram','instagram','#9a306d','◎'],['Novidades','novidades','#126050','◇'],['Facebook','facebook','#174ca7','f'],
  ['Smartphones','smartphones','#244c92','▯'],['Smartwatches','smartwatches','#593591','◷'],
  ['Áudio','audio','#12616c','♫'],['Setup gamer','gamer','#513b8f','◆']
];

function makeApp([label,id,color,symbol]) {
  const b = document.createElement('button');
  const ico = document.createElement('span');
  b.type='button'; b.className='rt-app'; b.dataset.rtApp=id;
  ico.className='rt-app-icon'; ico.style.setProperty('--app-color',color); ico.setAttribute('aria-hidden','true');
  ico.textContent=symbol;
  b.append(ico,document.createTextNode(label));
  return b;
}
rows.slice(0,6).forEach(row=>grid.append(makeApp(row)));
rows.forEach(row=>drawerGrid.append(makeApp(row)));
let trigger = null;
function setView(view) {
  const apps=view==='drawer', detail=view==='panel';
  drawer.hidden=!apps; drawer.classList.toggle('open',apps);
  panel.hidden=!detail; panel.classList.toggle('open',detail);
  swipe.setAttribute('aria-expanded',String(apps));
  homeParts.forEach(el=>{el.inert=apps||detail;});
  island.textContent=detail?'● RADAR':'●';
}
function go(hash) {
  setView('home');
  if(location.hash===hash) document.querySelector('#catalogo').scrollIntoView({block:'start'});
  else location.hash=hash;
}
function openDrawer() {
  trigger=swipe; setView('drawer');
  drawerGrid.querySelector('button')?.focus({preventScroll:true});
}
function show(id, app) {
  if(id==='radar') return go('#catalogo');
  if(id in socialURLs) {
    const social=document.createElement('a'); social.href=socialURLs[id];
    social.target='_blank'; social.rel='noopener noreferrer'; social.click(); return;
  }
  if(['smartphones','smartwatches','audio'].includes(id)) return go('#categoria/'+id);
  if(id==='gamer') return go('#colecao/gamer');
  trigger=app;
  const [heading, copy, target, action] = id==='cupons' ?
    ['Cupons','Nenhum cupom confirmado no momento. Veja as novidades do radar.','#cupons','Ver área de cupons'] : id==='novidades' ?
    ['Novidades','Explore os lançamentos conforme forem adicionados à curadoria.','#colecao/lancamentos','Ver lançamentos'] :
    ['Radar de ofertas',products.length ? 'Descubra a curadoria. Confira preço e disponibilidade na loja parceira.' : 'Novas seleções aparecem na nossa vitrine.','#ofertas','Explorar ofertas'];
  kicker.textContent='RADAR TECH / '+id.toUpperCase();
  title.textContent=heading; body.textContent=copy; link.href=target; link.textContent=action;
  setView('panel'); link.focus({preventScroll:true});
}
function goHome() {
  setView('home');
  (trigger && !trigger.closest('[hidden]') ? trigger : swipe).focus({preventScroll:true});
}
phone.addEventListener('click', e=>{
  const app=e.target.closest('[data-rt-app]');
  if(app) show(app.dataset.rtApp,app);
});
phone.addEventListener('keydown',e=>{
  if(e.key==='Escape' && (!panel.hidden||!drawer.hidden)) {e.preventDefault();goHome();}
});
link.addEventListener('click',()=>setView('home'));
document.querySelector('#rt-panel-back').addEventListener('click',goHome);
document.querySelector('#rt-drawer-back').addEventListener('click',goHome);
island.addEventListener('click',()=>go('#catalogo'));
swipe.addEventListener('click',()=>drawer.hidden?openDrawer():goHome());
let start=null;
phone.addEventListener('touchstart',e=>{if(panel.hidden&&drawer.hidden)start=e.touches[0].clientY;},{passive:true});
phone.addEventListener('touchend',e=>{if(start!==null&&start-e.changedTouches[0].clientY>45)openDrawer();start=null;},{passive:true});
phone.addEventListener('touchcancel',()=>{start=null;},{passive:true});
phone.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&panel.hidden&&drawer.hidden)start=e.clientY;});
phone.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'&&start!==null&&start-e.clientY>45)openDrawer();start=null;});
document.querySelector('#radar-experience').classList.add('rt-ready');
