/* ==========================================================
   stepper.js — 手順を1画面に1つ見せる
   stepView(手順, 番号, 全部の数) で HTML を返す。
   「次へ」は章ページ（pages.js）の下のボタンで進める
   ========================================================== */
function stepView(s,i,n){
  return `<div class="stepper"><div class="sh"><span class="sn">手順 ${i+1} / ${n}</span><h2 style="margin:0">${s.h}</h2></div>
  <div class="sgrid"><div class="sbody"><p>${s.b}</p>${s.ui&&s.ui.t?'<p class="hint">見本の中で<b style="color:#e5533a">赤く光っている所</b>が、操作する場所です。マウスを乗せるか「拡大して見る」を押すと、大きく見えます。</p>':''}</div>${s.ui&&s.ui.t||s.ui&&s.ui.h?`<div class="mockw"><button type="button" class="mzb"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M10 7v6M7 10h6"/></svg>拡大して見る</button><div class="mzoom">${ui(s.ui)}</div></div>`:'<div></div>'}</div></div>`;
}
