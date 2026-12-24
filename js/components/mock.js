/* ==========================================================
   mock.js — ソフトの画面見本を作る
   ui(設定) で HTML を返す。win()=GitHub Desktop、dlg()=ダイアログ、web()=ブラウザ
   ========================================================== */
/** ドロップ先の番号 */
const NUM=['①','②','③','④','⑤','⑥','⑦','⑧'];
/** ドロップ先の印（操作の練習の画面見本用）。
    class="…${Z(0)}" のように class の最後に書くと、class="… dz" data-i="0" data-n="①" になる */
const Z=i=>` dz" data-i="${i}" data-n="${NUM[i]}`;
/** メニューの項目は menu:{…,dz:{項目の番号:ドロップ先の番号}} で選べるようにできる。
    見本の部品に付けるクラス。hl＝赤く光らせる、dz:{部品id:番号}＝ドロップ先にする */
const cls=(s,id)=>id===undefined?'':(s.hl===id?' hl':'')+(s.dz&&s.dz[id]!==undefined?Z(s.dz[id]):'');
function win(s){
  const menus=['File','Edit','View','Repository','Branch','Help'];
  const mb=menus.map(m=>{
    const open=s.menu&&s.menu.name===m;
    const dd=open?`<div class="mdd">${s.menu.items.map((it,i)=>it==='-'?'<div class="sep"></div>':`<div class="${s.menu.hl===i?'hl':''}${s.menu.dz&&s.menu.dz[i]!==undefined?Z(s.menu.dz[i]):''}">${it}</div>`).join('')}</div>`:'';
    return `<span class="mm${open?' open':''}">${m}${dd}</span>`}).join('');
  const ch=s.ch||[];
  const left=s.tab==='history'
    ?(s.hist||[]).map((h,i)=>`<div class="hi">${h}<small>あなた · ${i===0?'たった今':'昨日'}</small></div>`).join('')
    :(ch.length?ch.map(f=>`<div class="fi"><span class="cbx"></span>${f}<span style="margin-left:auto;color:#9a6700">●</span></div>`).join(''):'<div class="empty">0 changed files</div>');
  const right=s.right||(s.diff?s.diff.map(l=>`<div class="${l[0]==='+'?'add':l[0]==='-'?'del':''}">${l}</div>`).join(''):'<div class="empty">No local changes<br>（変更はありません）</div>');
  const bdd=s.brMenu?`<div class="bdd"><div class="row"><span class="f">Filter</span><span class="nb${cls(s,'newbr')}">New branch</span></div><div class="gh">Default branch</div><div class="it${s.br==='main'?' cur':''}${cls(s,'bmain')}">main</div>${s.brs?`<div class="gh">Other branches</div>`+s.brs.map(b=>`<div class="it${s.br===b?' cur':''}">${b}</div>`).join(''):''}</div>`:'';
  return `<div class="win"><div class="mbar">${mb}</div>
  <div class="tbar"><div class="tbi${cls(s,'repo')}"><small>Current repository</small><b>${s.repo||'my-first-repo'}</b></div><div class="tbi${cls(s,'branch')}"><small>Current branch</small><b>${s.br||'main'}</b></div><div class="tbi${cls(s,'act')}"><small>${s.sub||'Last fetched just now'}</small><b>${s.act||'Fetch origin'}</b></div></div>
  <div class="bw">${bdd}<div class="wbody"><div class="lft"><div class="tabs"><span class="${s.tab!=='history'?'on':''}${cls(s,'tabC')}">Changes${ch.length?' '+ch.length:''}</span><span class="${s.tab==='history'?'on':''}${cls(s,'tabH')}">History</span></div>
  <div class="files${cls(s,'files')}">${left}</div>
  ${s.tab==='history'?'':`<div class="cm"><div class="inp${s.sum?' v':''}${cls(s,'sum')}">${s.sum||'Summary (required)'}</div><div class="inp${cls(s,'desc')}">Description</div><div class="cbtn${s.sum?'':' off'}${cls(s,'commit')}">Commit to ${s.br||'main'}</div></div>`}
  </div><div class="rgt">${right}</div></div></div></div>`}
function dlg(s){
  return `<div class="dlg"><div class="dh">${s.title}</div>${s.rows.map(r=>{
    if(r.chk!==undefined)return `<div class="dr"><div class="ck${cls(s,r.id)}"><span class="cbx${r.on?'':' no'}"></span>${r.chk}</div></div>`;
    if(r.rad!==undefined)return `<div class="dr"><div class="ck${cls(s,r.id)}"><span class="rad${r.on?'':' no'}"></span>${r.rad}</div></div>`;
    if(r.info)return `<div class="dr"><div class="info">${r.info}</div></div>`;
    return `<div class="dr"><label>${r.l}</label><div style="display:flex;gap:6px"><div class="inp${r.v?' v':''}${cls(s,r.id)}" style="flex:1">${r.v||''}</div>${r.btn?`<span class="b2">${r.btn}</span>`:''}</div></div>`}).join('')}
  <div class="df">${s.cancel===false?'':'<span class="b2">Cancel</span>'}<span class="b1${cls(s,'ok')}">${s.btn}</span></div></div>`}
const web=(url,body,hlUrl)=>`<div class="web"><div class="wbar"><i></i><i></i><i></i><span class="url${hlUrl?' hl':''}">${url}</span></div><div class="wb">${body}</div></div>`;
function ui(s){if(!s)return'';if(s.t==='win')return win(s);if(s.t==='dlg')return dlg(s);if(s.t==='web')return web(s.url,s.body,s.hlUrl);return s.h}
