/* ==========================================================
   pages.js — 各ページの組み立て
   home / chapter / practice / test / words
   ========================================================== */

function home(){
  const doneN=CH.filter(c=>st.done[c.id]).length;
  app.innerHTML=`<section class="band hero"><div class="in"><div><h1>GitHub Desktop と GitHub を、いちばんやさしく。</h1><p>パソコンが苦手でも大丈夫。むずかしい言葉は使わず、アニメーションと本物そっくりの画面で、押す場所を1つずつ案内します。</p><p style="font-size:17px">学習済み：${doneN} / ${CH.length} 章</p><a class="btn" href="#ch1">第1章からはじめる</a></div>${player('A')}</div></section>
  <section class="band"><div class="in"><h2>目次</h2><p>上から順に進めるのがおすすめです。どの章も「アニメで見る → 手順を1つずつ → 練習 → クイズ」の順になっています。</p>
  <div class="grid">${CH.map((c,i)=>`<a class="cc" href="#${c.id}"><small>第${i+1}章</small><b>${c.t}</b><span>${c.sub}</span>${st.done[c.id]?'<span class="done">学習済み</span>':''}</a>`).join('')}
  <a class="cc" href="#practice"><small>練習</small><b>並べる練習</b><span>選択肢をドラッグして、手順を正しく並べる</span></a>
  <a class="cc" href="#test"><small>テスト</small><b>まとめテスト</b><span>全部の章からランダムに10問${st.best.test!=null?`（最高 ${st.best.test} 点）`:''}</span></a>
  <a class="cc" href="#words"><small>辞書</small><b>ことば辞典</b><span>英語のボタン名と、読み方・意味</span></a></div></div></section>`;
  app.querySelectorAll('.player').forEach(initPlayer);
}
function chapter(idx){
  const c=CH[idx];
  app.innerHTML=`<section class="band"><div class="in"><p class="kick">第${idx+1}章</p><h1>${c.t}</h1><p class="lead">${c.intro}</p>
  <h3 style="margin-top:20px">この章のことば</h3><div class="words">${c.words?c.words.map(w=>`<div class="word"><b>${w[0]}</b><i>${w[1]}</i><p>${w[2]}</p></div>`).join(''):''}</div></div></section>
  ${c.sc?`<section class="band soft"><div class="in"><h2>アニメで見る</h2><p>「次へ →」を押すと、1場面ずつ進みます。自分のペースでどうぞ。</p>${player(c.sc)}</div></section>`:''}
  ${c.steps?`<section class="band" id="steps"><div class="in"><h2>手順を1つずつ</h2><div class="stepper" id="stp"></div><details class="all"><summary>すべての手順を一覧で見る</summary><ol>${c.steps.map(s=>`<li><b>${s.h}</b><br>${s.b}</li>`).join('')}</ol></details></div></section>`:''}
  ${c.faq?`<section class="band"><div class="in"><h2>こんなときは</h2><p>見出しを押すと、直し方が開きます。</p>${c.faq.map(f=>`<details class="faq"><summary>${f[0]}</summary><div>${f[1]}</div></details>`).join('')}</div></section>`:''}
  <section class="band soft"><div class="in"><h2>ポイント</h2><ul class="tips">${c.tips.map(t=>`<li>${t}</li>`).join('')}</ul></div></section>
  ${c.dnd?`<section class="band"><div class="in"><h2>並べる練習</h2><div class="ex" id="dnd"></div></div></section>`:''}
  <section class="band${c.dnd?' soft':''}"><div class="in"><h2>確認クイズ</h2><p>全問正解でこの章は「学習済み」になります。</p><div class="qz" id="qz"></div></div></section>
  <section class="band"><div class="in pager">${idx>0?`<a class="btn sub" style="color:var(--g)" href="#${CH[idx-1].id}">← 第${idx}章へ</a>`:'<a class="btn sub" style="color:var(--g)" href="#home">← 目次へ</a>'}${idx<CH.length-1?`<a class="btn" href="#${CH[idx+1].id}">第${idx+2}章へ →</a>`:'<a class="btn" href="#test">まとめテストへ →</a>'}</div></section>`;
  app.querySelectorAll('.player').forEach(initPlayer);
  if(c.steps)stepper(document.getElementById('stp'),c.steps);
  if(c.dnd)dnd(document.getElementById('dnd'),c.dnd);
  quiz(document.getElementById('qz'),c.quiz,c.id);
}
function practice(){
  app.innerHTML=`<section class="band"><div class="in"><h1>並べる練習</h1><p class="lead">選択肢を枠の中へドラッグ＆ドロップして、正しい順番に並べます。体で覚えるのがいちばんの近道です。</p>${Object.keys(DND).map(k=>`<div class="ex" data-d="${k}"></div>`).join('')}</div></section>`;
  app.querySelectorAll('[data-d]').forEach(b=>dnd(b,b.dataset.d));
}
function test(){
  const pool=shuffle(CH.flatMap(c=>c.quiz)).slice(0,10);
  app.innerHTML=`<section class="band"><div class="in"><h1>まとめテスト</h1><p class="lead">全部の章から、ランダムに10問出します。何度でも挑戦できます。${st.best.test!=null?`これまでの最高は <b>${st.best.test} 点</b>です。`:''}</p><div class="qz" id="qz"></div></div></section>`;
  quiz(document.getElementById('qz'),pool,'test');
}
function words(){
  app.innerHTML=`<section class="band"><div class="in"><h1>ことば辞典</h1><p class="lead">GitHub Desktop の画面に出てくる英語と、その読み方・意味です。</p><div class="words">${WORDS.map(w=>`<div class="word"><b>${w[0]}</b><i>${w[1]}</i><p>${w[2]}</p></div>`).join('')}</div></div></section>`;
}
