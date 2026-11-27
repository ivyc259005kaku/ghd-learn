/* ==========================================================
   main.js — 起動とページ切り替え
   URL の #ch1 などを見て表示するページを決める。メニューと文字サイズのボタンもここ。最後に読み込む
   ========================================================== */
function route(){
  timers.forEach(clearInterval);timers=[];try{speechSynthesis.cancel()}catch(e){}
  const h=(location.hash||'#home').slice(1);
  const ci=CH.findIndex(c=>c.id===h);
  if(ci>=0)chapter(ci);else if(h==='practice')practice();else if(h==='test')test();else if(h==='words')words();else home();
  document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('cur',a.dataset.nav===(ci>=0?'':h)||(h==='home'&&a.dataset.nav==='home')));
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
const mb=document.getElementById('mb'),menu=document.getElementById('menu');
const openM=o=>{menu.hidden=!o;mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');mb.querySelector('span').textContent=o?'とじる':'メニュー'};
mb.addEventListener('click',()=>{openM(menu.hidden);if(!menu.hidden)menu.querySelector('.nv').focus()});
menu.addEventListener('click',e=>{if(e.target.closest('a'))openM(false)});
document.addEventListener('click',e=>{if(!menu.hidden&&!e.target.closest('.top'))openM(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){openM(false);mb.focus()}});
const fs=document.getElementById('fs');
const setFs=()=>{const b=document.documentElement.classList.contains('big');fs.textContent=b?'文字をふつうに':'文字を大きく';fs.setAttribute('aria-pressed',b)};
fs.addEventListener('click',()=>{document.documentElement.classList.toggle('big');try{localStorage.setItem('ghd-big',document.documentElement.classList.contains('big')?'1':'0')}catch(e){}setFs()});
setFs();route();
