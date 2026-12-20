/* ==========================================================
   main.js — 起動とページ切り替え
   URL の #ch1 などを見て表示するページを決める。メニューと文字サイズのボタンもここ。最後に読み込む
   ========================================================== */
function route(){
  timers.forEach(clearInterval);timers=[];
  pager=null;window.onresize=null;
  const h=(location.hash||'#home').slice(1);
  const m=h.match(/^(ch\d+)(?:-(\d+))?$/);           // #ch2 や #ch2-5（5画面目）
  const ci=m?CH.findIndex(c=>c.id===m[1]):-1;
  const isHome=ci<0&&!['practice','test','words'].includes(h);
  document.body.classList.toggle('paged',ci>=0||isHome);   // 章ページと目次はスクロールなしの1画面表示
  if(ci>=0)chapter(ci,m[2]?m[2]-1:0);else if(h==='practice')practice();else if(h==='test')test();else if(h==='words')words();else home();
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
// 章ページでは、キーボードの → ← でも「次へ」「戻る」
document.addEventListener('keydown',e=>{if(!pager||!menu.hidden||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.target.closest&&e.target.closest('input,textarea,select'))return;
  if(e.key==='ArrowRight'){e.preventDefault();pager.next()}else if(e.key==='ArrowLeft'){e.preventDefault();pager.prev()}});
const fs=document.getElementById('fs');
const setFs=()=>{const b=document.documentElement.classList.contains('big');fs.textContent=b?'文字をふつうに':'文字を大きく';fs.setAttribute('aria-pressed',b)};
fs.addEventListener('click',()=>{document.documentElement.classList.toggle('big');try{localStorage.setItem('ghd-big',document.documentElement.classList.contains('big')?'1':'0')}catch(e){}setFs()});
// 拡大鏡のオン／オフ。マウスが使えるパソコンだけにボタンを出す（スマホでは拡大鏡が出ないため）
const ln=document.getElementById('ln');
if(matchMedia('(hover:hover) and (pointer:fine)').matches)ln.hidden=false;
const setLn=()=>{const o=document.documentElement.classList.contains('lens-on');ln.textContent=o?'拡大鏡をオフにする':'拡大鏡をオンにする';ln.setAttribute('aria-pressed',o)};
ln.addEventListener('click',()=>{document.documentElement.classList.toggle('lens-on');try{localStorage.setItem('ghd-lens',document.documentElement.classList.contains('lens-on')?'1':'0')}catch(e){}setLn()});
setFs();setLn();route();
