/* ==========================================================
   state.js — 学習の記録
   学習済みの章とテストの最高点をブラウザに保存（localStorage）。保存できない環境でも動く
   ========================================================== */
let st={done:{},best:{}};
try{const v=JSON.parse(localStorage.getItem('ghd-learn')||'null');if(v)st=Object.assign(st,v)}catch(e){}
const save=()=>{try{localStorage.setItem('ghd-learn',JSON.stringify(st))}catch(e){}};
try{if(localStorage.getItem('ghd-big')==='1')document.documentElement.classList.add('big')}catch(e){}

