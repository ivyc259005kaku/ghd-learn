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
