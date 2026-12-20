/* ==========================================================
   stepper.js — 手順を1画面に1つ見せる
   stepView(手順, 番号, 全部の数) で HTML を返す。
   「次へ」は章ページ（pages.js）の下のボタンで進める
   ========================================================== */
/** マウスを乗せられる画面か（パソコン）。スマホ・タブレットは false */
const HOVER=matchMedia('(hover:hover) and (pointer:fine)').matches;
function stepView(s,i,n){
  // 手順の本文は短く。補足（more）があれば「くわしく見る」を押すと開く
  const more=s.more?`<details class="more"><summary>くわしく見る</summary><div>${s.more}</div></details>`:'';
  // 見本の上には「赤い枠＝押す場所」だけを小さく出す。マウスが使える画面だけ、拡大鏡の案内を足す
  const tag=`<span class="mtag"><i></i>赤い枠＝押す場所${HOVER?'<small>（マウスを乗せると大きく見えます）</small>':''}</span>`;
  return `<div class="stepper"><div class="sh"><span class="sn">手順 ${i+1}</span><h2 style="margin:0">${s.h}</h2></div>
  <div class="sgrid"><div class="sbody"><p>${s.b}</p>${more}</div>${s.ui&&s.ui.t||s.ui&&s.ui.h?`<div class="mockw">${tag}<button type="button" class="mzb"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M10 7v6M7 10h6"/></svg>拡大して見る</button><div class="mzoom">${ui(s.ui)}</div></div>`:'<div></div>'}</div></div>`;
}
