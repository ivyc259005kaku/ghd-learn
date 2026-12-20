/* ==========================================================
   util.js — 共通の小道具
   どのファイルからも使う関数。いちばん最初に読み込む
   ========================================================== */

/** 表示先（ページの中身を入れる場所） */
const app=document.getElementById('app');

/** 配列をランダムに並べかえた「新しい配列」を返す */
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/** 英語のボタン名を赤字で表示する： E('Commit to main') */
const E=t=>`<span class="en">${t}</span>`;
/** キーボードのキーや入力例を枠つきで表示する： K('Ctrl') */
const K=t=>`<span class="kbd">${t}</span>`;

/* ----------------------------------------------------------
   「GitHub Desktop」（アプリ）と「GitHub」（倉庫）を見分けやすくする
   表示された文章の中から2つの名前を見つけて、太字にする。
   文章のデータは書きかえずに、表示するときに自動で付ける。
   画面の見本・英語のボタン名（赤字）・アニメの絵の中には付けない（本物の画面と見た目が変わるため）
   ---------------------------------------------------------- */
const NAME_RE=/GitHub Desktop|GitHub(?![\w.])/g;
const NAME_SKIP='.mzoom,.mzm,.lens,.scr,.mockw,svg,.en,.kbd,.gd,.gh,.hhero,script,style,textarea,input';
function markNames(root){
  if(!root)return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>
    n.nodeValue.includes('GitHub')&&!(n.parentElement&&n.parentElement.closest(NAME_SKIP))?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT});
  const list=[];while(w.nextNode())list.push(w.currentNode);
  list.forEach(n=>{
    const t=n.nodeValue;NAME_RE.lastIndex=0;if(!NAME_RE.test(t))return;NAME_RE.lastIndex=0;
    const f=document.createDocumentFragment();let last=0,m;
    while((m=NAME_RE.exec(t))){
      if(m.index>last)f.appendChild(document.createTextNode(t.slice(last,m.index)));
      const s=document.createElement('span');s.className=m[0]==='GitHub'?'gh':'gd';s.textContent=m[0];f.appendChild(s);last=m.index+m[0].length}
    if(last<t.length)f.appendChild(document.createTextNode(t.slice(last)));
    n.replaceWith(f)});
}
// ページの中身が変わるたびに（字幕・クイズの次の問題なども）自動で印を付ける
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{
  if(n.nodeType===3){if(n.parentElement)markNames(n.parentElement)}else if(n.nodeType===1)markNames(n)})))
  .observe(app,{childList:true,subtree:true});
