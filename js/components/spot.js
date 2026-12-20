/* ==========================================================
   spot.js — 場所をさがす練習（画面見本つきの練習）
   spotQuiz(入れる場所, 練習データ)。問題を1つずつ出し、答えは画面見本の点線の場所をクリック（タップ）する。
   問題は作業の順番どおりに出る（chips の番号 0,1,2… の順）。番号 -1 の「まちがいの選択肢」は使わない。
   練習データに scene があるとき、dnd() からこちらが呼ばれる
   ========================================================== */
function spotQuiz(box,ex){
  const qs=ex.chips.filter(c=>c[1]>=0).sort((a,b)=>a[1]-b[1]);   // [文, 正しい場所の番号] を順番どおりに
  let k=0,miss=0,first=0,state='ask',bad=-1;                      // state：ask（答え待ち）／ok（正解した）／end（全部終わった）
  const r=()=>{
    const q=qs[k];
    let head;
    if(state==='end'){
      head=`<p class="qb">結果</p><p class="sqq">${qs.length} 問中 <b>${first} 問</b>を、1回目で正解しました。</p><p class="sqx">${ex.x}</p>
        <div class="snav"><button type="button" class="sbtn pri" data-x="again">もう一度チャレンジ</button></div>`;
    }else{
      head=`<p class="qb">問題 ${k+1} / ${qs.length}</p><p class="sqq">この操作をするのは、画面のどこ？</p><p class="sop">${q[0]}</p>`+
        (state==='ok'?`<p class="sfb ok">正解！</p><div class="snav"><button type="button" class="sbtn pri" data-x="next">${k<qs.length-1?'次の問題 →':'結果を見る'}</button></div>`:
         miss>=2?`<p class="sfb ng">正解は、<b>光っている場所</b>です。そこをクリックしてみましょう。</p>`:
         miss===1?`<p class="sfb ng">ちがいます。もう一度さがしてみましょう。</p>`:
         `<p class="sfh">画面の中の、点線で囲まれた場所をクリック（タップ）して答えます。</p>`);
    }
    box.innerHTML=`<h3>${ex.t}</h3><p class="exd">${ex.d}</p>
      <div class="spot"><div class="sq" aria-live="polite">${head}</div>
      <div class="scrw"><button type="button" class="mzb"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M10 7v6M7 10h6"/></svg>拡大して見る</button><div class="scr mzoom spotscr" aria-label="画面見本">${ex.scene()}</div></div></div>`;
    // 点線の場所：もう正解した所には順番の番号、まちがえた所は一瞬赤く、2回まちがえたら正解の場所を光らせる
    box.querySelectorAll('.dz').forEach(z=>{const i=+z.dataset.i;
      z.setAttribute('role','button');z.setAttribute('tabindex',state==='ask'?'0':'-1');
      const done=qs.findIndex(c=>c[1]===i);
      if(done>=0&&(done<k||(done===k&&state!=='ask')||state==='end')){z.classList.add('got');z.dataset.n=String(done+1)}
      if(state==='ask'&&i===bad&&miss<2)z.classList.add('miss');   // 正解を光らせるときは、まちがえた印は消す
      if(state==='ask'&&miss>=2&&i===q[1])z.classList.add('show')});
  };
  const pick=i=>{if(state!=='ask')return;
    if(i===qs[k][1]){if(miss===0)first++;state='ok';bad=-1}else{miss++;bad=i}
    r();const b=box.querySelector('[data-x=next]');if(b)b.focus()};
  box.addEventListener('click',e=>{
    const x=e.target.closest('[data-x]');
    if(x){if(x.dataset.x==='next'){k++;miss=0;bad=-1;state=k<qs.length?'ask':'end'}
      if(x.dataset.x==='again'){k=0;miss=0;first=0;bad=-1;state='ask'}r();return}
    const z=e.target.closest('.dz');if(z&&box.contains(z))pick(+z.dataset.i)});
  box.addEventListener('keydown',e=>{const z=e.target.closest&&e.target.closest('.dz');if(z&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(+z.dataset.i)}});
  r();
}
