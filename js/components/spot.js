/* ==========================================================
   spot.js — 場所をさがす練習（画面見本つきの練習）
   spotQuiz(入れる場所, 練習データ)。問題を1つずつ出し、答えは画面見本の点線の場所をクリック（タップ）する。
   迷わないための手助け：答え方の説明、点線の意味の説明、まちがえたときに押したものの名前、ヒント（答えがある画面だけ明るくする）。
   問題は作業の順番どおりに出る（chips の番号 0,1,2… の順）。番号 -1 の「まちがいの選択肢」は使わない。
   練習データに scene があるとき、dnd() からこちらが呼ばれる
   ========================================================== */
function spotQuiz(box,ex){
  const qs=ex.chips.filter(c=>c[1]>=0).sort((a,b)=>a[1]-b[1]);   // [文, 正しい場所の番号] を順番どおりに
  let k=0,miss=0,first=0,state='ask',bad=-1,hint=false,badName='';  // state：ask（答え待ち）／ok（正解した）／end（全部終わった）。hint＝ヒントを出したか。badName＝まちがえて押した場所の名前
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
         miss===1?`<p class="sfb ng">${badName?`押したのは${badName}です。`:'ちがいます。'}もう一度さがしてみましょう。</p>${hintBtn()}`:
         `<p class="sfh">↓ 下の画面見本で、点線の枠の中から1つ選んで押してください。</p>${hintBtn()}`);
    }
    box.innerHTML=`<h3>${ex.t}</h3><p class="exd">${ex.d}</p>
      <div class="spot"><div class="sq" aria-live="polite">${head}</div>
      <div class="scrw"><p class="slg"${state==='end'?' hidden':''}><span class="slgbox" aria-hidden="true"></span>点線の枠＝押せる場所の候補（<b class="slgn"></b>個）</p><button type="button" class="mzb"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M10 7v6M7 10h6"/></svg>拡大して見る</button><div class="scr mzoom spotscr" aria-label="画面見本">${ex.scene()}</div></div></div>`;
    // 点線の場所：もう正解した所には順番の番号、まちがえた所は一瞬赤く、2回まちがえたら正解の場所を光らせる
    box.querySelectorAll('.dz').forEach(z=>{const i=+z.dataset.i;
      z.setAttribute('role','button');z.setAttribute('tabindex',state==='ask'?'0':'-1');
      const done=qs.findIndex(c=>c[1]===i);
      if(done>=0&&(done<k||(done===k&&state!=='ask')||state==='end')){z.classList.add('got');z.dataset.n=String(done+1)}
      if(state==='ask'&&i===bad&&miss<2)z.classList.add('miss');   // 正解を光らせるときは、まちがえた印は消す
      if(state==='ask'&&miss>=2&&i===q[1])z.classList.add('show')});
    const n=box.querySelector('.slgn');if(n)n.textContent=box.querySelectorAll('.spotscr .dz').length;
    // ヒント：答えがある画面（ウィンドウ）だけを明るくし、ほかの画面はうすくする。ボタンそのものは教えない
    if(state==='ask'&&hint&&miss<2){const a=box.querySelector(`.spotscr .dz[data-i="${q[1]}"]`),sc=box.querySelector('.spotscr .scn');
      if(a&&sc){let w=a;while(w.parentElement&&w.parentElement!==sc)w=w.parentElement;
        [...sc.children].forEach(c=>c.classList.toggle(c===w?'hfocus':'hdim',true))}}
  };
  // ヒントのボタン（押したあとは説明に変わる）
  const hintBtn=()=>hint?`<p class="shint">ヒント：答えは、<b>明るく見えている画面</b>の中にあります。</p>`:`<div class="snav"><button type="button" class="sbtn" data-x="hint">ヒントを見る</button></div>`;
  // まちがえて押した場所の名前（英語のボタンには日本語の意味も付ける）
  const JP={'Sign in':'ログイン','Sign up':'新しく登録','Finish':'完了','Download for Windows':'Windows用をダウンロード','Sign in to GitHub.com':'GitHub.com にログイン','Fetch origin':'新しい記録がないか見に行く','History':'これまでの記録','Create repository':'リポジトリを作る','Publish repository':'リポジトリを公開','Summary (required)':'何をしたかの短いメッセージ','Publish branch':'ブランチを公開','Create branch':'ブランチを作る','Current branch':'今のブランチ','New branch':'新しいブランチ'};
  const nameOf=z=>{const bt=z.classList.contains('tbi')&&z.querySelector('b');let t=((bt||z).textContent||'').replace(/●/g,'').replace(/\s+/g,' ').trim();if(!t)return'';
    if(/^[\d ]+$/.test(t))return'「確認コードの入力欄」';   // 数字だけの欄は、何の欄かを伝える
    const lab=z.classList.contains('inp')&&z.closest('.dr')&&z.closest('.dr').querySelector('label');if(lab)return`「${lab.textContent}」の入力欄`;
    const jp=JP[t]||(t.startsWith('Push origin')?'GitHubに送る':t.startsWith('Pull origin')?'GitHubの新しい記録を取りこむ':t.startsWith('New repository')?'新しいリポジトリを作る':t.startsWith('Clone repository')?'GitHubの箱を複製する':t.startsWith('Add local')?'パソコンのフォルダを箱にする':t.startsWith('Initialize')?'READMEを最初から入れる':t.startsWith('Changes')?'変更の一覧':t.startsWith('Commit to')?'記録（コミット）する':'');
    if(t.length>24)t=t.slice(0,22)+'…';return`「${t}」${jp?`（${jp}）`:''}`};
  const pick=i=>{if(state!=='ask')return;
    if(i===qs[k][1]){if(miss===0)first++;state='ok';bad=-1;badName=''}else{miss++;bad=i;const z=box.querySelector(`.spotscr .dz[data-i="${i}"]`);badName=z?nameOf(z):''}
    r();const b=box.querySelector('[data-x=next]');if(b)b.focus()};
  box.addEventListener('click',e=>{
    const x=e.target.closest('[data-x]');
    if(x){if(x.dataset.x==='next'){k++;miss=0;bad=-1;badName='';hint=false;state=k<qs.length?'ask':'end'}
      if(x.dataset.x==='again'){k=0;miss=0;first=0;bad=-1;badName='';hint=false;state='ask'}
      if(x.dataset.x==='hint')hint=true;
      r();if(x.dataset.x==='hint'){const h=box.querySelector('.shint');if(h)h.setAttribute('tabindex','-1'),h.focus()}return}
    const z=e.target.closest('.dz');if(z&&box.contains(z))pick(+z.dataset.i)});
  box.addEventListener('keydown',e=>{const z=e.target.closest&&e.target.closest('.dz');if(z&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pick(+z.dataset.i)}});
  r();
}
