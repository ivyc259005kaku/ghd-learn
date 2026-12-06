/* ==========================================================
   pages.js — 各ページの組み立て
   home / chapter / practice / test / words
   ========================================================== */

/* 目次（ホーム）：スクロールなしの1画面。上に進み具合、まん中に8章のカード、下に練習・テスト・辞典 */
const ICON={  // 章カードの小さな絵（線で描くアイコン）
ch1:'<circle cx="7" cy="12" r="3"/><circle cx="17" cy="6" r="3"/><circle cx="17" cy="18" r="3"/><path d="M10 11l4-3M10 13l4 3"/>',
ch2:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 5-7 8-7s7 2 8 7"/>',
ch3:'<path d="M3 8l9-4 9 4v9l-9 4-9-4z"/><path d="M3 8l9 4 9-4M12 12v9"/>',
ch4:'<path d="M3 12h18"/><circle cx="7" cy="12" r="2.5"/><circle cx="17" cy="12" r="2.5"/><path d="M12 5v4M12 15v4"/>',
ch5:'<path d="M8 20V5M4 9l4-4 4 4M16 4v15M12 15l4 4 4-4"/>',
ch6:'<circle cx="6" cy="19" r="2.5"/><circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="8" r="2.5"/><path d="M6 7.5v9M18 10.5c0 4-6 3-11 7"/>',
ch7:'<circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M6 7.5v4c0 4 4 5 10 6.5M6 11.5V21"/>',
ch8:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>'};
const icon=(id,sz)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[id]}</svg>`;
function home(){
  const doneN=CH.filter(c=>st.done[c.id]).length;
  const nextC=CH.find(c=>!st.done[c.id]);          // つぎに学ぶ章（全部終わったら undefined）
  const ni=nextC?CH.indexOf(nextC):-1;
  // 進み具合：8章を枝の線と丸で表す（終わった章は色つき）
  const W=520,X=i=>24+i*(W-48)/7;
  const route=`<svg class="route" viewBox="0 0 ${W} 64" role="img" aria-label="学習済み ${doneN} / ${CH.length} 章">
    <path d="M${X(0)} 26H${X(7)}" stroke="rgba(255,255,255,.35)" stroke-width="6" stroke-linecap="round"/>
    ${doneN?`<path d="M${X(0)} 26H${X(Math.max(0,(ni<0?7:ni)-0))}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`:''}
    ${CH.map((c,i)=>`<a href="#${c.id}"><circle cx="${X(i)}" cy="26" r="${i===ni?15:12}" fill="${st.done[c.id]?'#fff':'#17573a'}" stroke="${st.done[c.id]||i===ni?'#fff':'rgba(255,255,255,.55)'}" stroke-width="${i===ni?4:3}"/>
      <text x="${X(i)}" y="31" text-anchor="middle" fill="${st.done[c.id]?'#17573a':'#fff'}" font-size="14" font-weight="700">${st.done[c.id]?'✓':i+1}</text></a>`).join('')}
  </svg>`;
  app.innerHTML=`<div class="hm">
  <section class="hhero"><div class="hin">
    <div class="ht"><h1><span class="nw">GitHub Desktop と GitHub を、</span><span class="nw">いちばんやさしく。</span></h1><p>パソコンが苦手でも大丈夫。アニメと本物そっくりの画面で、押す場所を1つずつ案内します。</p></div>
    <div class="hp"><p class="hpl">あなたの進み具合　<b>${doneN} / ${CH.length} 章</b></p>${route}
      <a class="btn" href="#${nextC?nextC.id:'test'}">${nextC?(doneN?`つづきから：第${ni+1}章 →`:'第1章からはじめる →'):'まとめテストに挑戦 →'}</a></div>
  </div></section>
  <section class="hbody"><div class="hin">
    <h2 class="hh">目次 <span class="lgd">${[['#1d6b47','入門'],['#2f6fd6','基本操作'],['#c98a0b','ブランチ'],['#4f6470','困ったとき']].map(([c,t])=>`<i style="--cc:${c}">${t}</i>`).join('')}</span><small>上から順に進めるのがおすすめです</small></h2>
    <div class="cgrid">${CH.map((c,i)=>`<a class="ccard${st.done[c.id]?' is-done':''}${i===ni?' is-next':''}" href="#${c.id}" style="--cc:${c.col}">
      <span class="cn">${i+1}</span><span class="ci">${icon(c.id,30)}</span>
      <b>${c.t}</b><span class="cs">${c.sub}</span>
      ${st.done[c.id]?'<span class="tag done">✓ 学習済み</span>':i===ni?'<span class="tag next">つぎはここ</span>':''}</a>`).join('')}</div>
    <div class="hlinks">
      <a class="hl1" href="#practice"><b>並べる練習</b><span>画面の上に操作をドロップ</span></a>
      <a class="hl1" href="#test"><b>まとめテスト</b><span>ランダム10問${st.best.test!=null?`・最高 ${st.best.test} 点`:''}</span></a>
      <a class="hl1" href="#words"><b>ことば辞典</b><span>英語のボタン名と意味</span></a>
    </div>
  </div></section></div>`;
}
/* 章ページは「1画面ずつ」。下の「次へ」で、アニメの場面・手順・練習・クイズの順に進む。
   画面の並び（S）は、その章にある項目から自動で作る */
let pager=null;   // 今の章の {next, prev}（キーボードの ← → からも使う）
function chapter(idx,start){
  const c=CH[idx];
  const S=[];
  if(c.sc)S.push({k:'anim',t:'アニメで見る'});   // 章を開くと、まずその章のアニメが流れる
  S.push({k:'intro',t:'この章について'});
  (c.steps||[]).forEach((_,i)=>S.push({k:'step',i,t:`手順 ${i+1} / ${c.steps.length}`}));
  if(c.faq)S.push({k:'faq',t:'こんなときは'});
  S.push({k:'tips',t:'ポイント'});
  if(c.dnd)S.push({k:'dnd',t:'並べる練習'});
  S.push({k:'quiz',t:'確認クイズ'});
  let j=Math.min(Math.max(start||0,0),S.length-1),pl=null;

  app.innerHTML=`<div class="chv" style="--cc:${c.col}">
  <div class="chbar"><span class="kick">第${idx+1}章</span><b>${c.t}</b><div class="prog" aria-hidden="true"><i></i></div></div>
  <div class="chbody" id="chb"></div>
  <nav class="chnav" aria-label="ページ送り"><button type="button" class="nbtn" id="pv"></button><span class="ninfo" id="ni"></span><button type="button" class="nbtn pri" id="nx"></button></nav></div>`;
  const body=document.getElementById('chb'),pv=document.getElementById('pv'),nx=document.getElementById('nx');

  const pvLabel=()=>j>0?'← 戻る':idx>0?'← 前の章':'← 目次';
  const nxLabel=()=>j<S.length-1?'次へ →':idx<CH.length-1?`第${idx+2}章へ →`:'まとめテストへ →';
  const render=(fromEnd)=>{
    const s=S[j];pl=null;timers.forEach(clearInterval);timers=[];
    let h='';
    if(s.k==='intro')h=`<h1>${c.t}</h1><p class="lead">${c.intro}</p>
      ${c.words?`<h3>この章のことば</h3><div class="words">${c.words.map(w=>`<div class="word"><b>${w[0]}</b><i>${w[1]}</i><p>${w[2]}</p></div>`).join('')}</div>`:''}
      <p class="hint" style="margin-top:18px">「次へ →」で1画面ずつ進みます。キーボードの → ← キーでも進めます。</p>`;
    if(s.k==='anim')h=player(c.sc,true);
    if(s.k==='step')h=stepView(c.steps[s.i],s.i,c.steps.length);
    if(s.k==='faq')h=`<h2>こんなときは</h2><p>見出しを押すと、直し方が開きます。</p><div class="faqs">${c.faq.map(f=>`<details class="faq"><summary>${f[0]}</summary><div>${f[1]}</div></details>`).join('')}</div>`;
    if(s.k==='tips')h=`<h2>ポイント</h2><ul class="tips">${c.tips.map(t=>`<li>${t}</li>`).join('')}</ul>
      ${c.steps?`<details class="all"><summary>この章の手順を一覧で見る</summary><ol>${c.steps.map(x=>`<li><b>${x.h}</b><br>${x.b}</li>`).join('')}</ol></details>`:''}`;
    if(s.k==='dnd')h=`<div class="ex" id="dnd"></div>`;
    if(s.k==='quiz')h=`<h2>確認クイズ <small class="h2s">全問正解でこの章は「学習済み」になります</small></h2><div class="qz" id="qz"></div>`;
    body.innerHTML=`<div class="in">${h}</div>`;body.scrollTop=0;
    if(s.k==='anim'){
      pl=initPlayer(body.querySelector('.player'),fromEnd?99:1,!fromEnd);
      // アニメの画面では「戻る」「次へ」を「最初から」「自動で再生」のすぐ下に出す
      body.querySelector('.player .ctl').insertAdjacentHTML('afterend',`<div class="pnav"><button type="button" class="nbtn" data-p="prev">${pvLabel()}</button><button type="button" class="nbtn pri" data-p="next">${nxLabel()}</button></div>`);
      body.querySelector('[data-p=prev]').onclick=()=>prev();body.querySelector('[data-p=next]').onclick=()=>next();
    }
    app.querySelector('.chnav').classList.toggle('in-anim',s.k==='anim');
    if(s.k==='dnd')dnd(document.getElementById('dnd'),c.dnd);
    if(s.k==='quiz')quiz(document.getElementById('qz'),c.quiz,c.id);
    // 下のボタンと進み具合
    pv.textContent=pvLabel();nx.textContent=nxLabel();
    document.getElementById('ni').textContent=`${j+1} / ${S.length}　${s.t}`;
    app.querySelector('.prog i').style.width=((j+1)/S.length*100)+'%';
    try{history.replaceState(null,'',`#${c.id}${j?'-'+(j+1):''}`)}catch(e){}
    fit();
  };
  const next=()=>{if(pl&&pl.next())return;if(j<S.length-1){j++;render()}else location.hash=idx<CH.length-1?CH[idx+1].id:'test'};
  const prev=()=>{if(pl&&pl.prev())return;if(j>0){j--;render(true)}else location.hash=idx>0?CH[idx-1].id:'home'};
  nx.onclick=next;pv.onclick=prev;pager={next,prev};
  // 画面に入りきらないときは、見本の部分だけを縮めてスクロールをなくす（PC向け）
  //   set(倍率) で縮め、size() で今の高さを測る。min より小さくはしない（読めなくなるため）
  const over=()=>body.scrollHeight-body.clientHeight;
  const shrink=(size,get,set,min)=>{for(let k=0;k<4&&over()>1;k++){const z=get(),h=size();if(!h)break;set(Math.max(min,z*(h-over()-4)/h).toFixed(3));if(get()<=min)break}};
  const fit=()=>{if(innerWidth<821)return;const s=S[j];
    if(s.k==='step'){const m=body.querySelector('.sgrid .mzoom');if(!m)return;m.style.zoom=1;
      shrink(()=>m.getBoundingClientRect().height,()=>+m.style.zoom||1,v=>m.style.zoom=v,.7)}
    if(s.k==='dnd'){const ex=document.getElementById('dnd');if(!ex)return;
      const gv=n=>+ex.style.getPropertyValue(n)||1,sv=n=>v=>ex.style.setProperty(n,v);
      sv('--z')(1);sv('--zx')(1);
      shrink(()=>ex.querySelector('.scr').getBoundingClientRect().height,()=>gv('--z'),sv('--z'),.6);   // まず画面見本だけ
      shrink(()=>ex.getBoundingClientRect().height,()=>gv('--zx'),sv('--zx'),.8)}};                // それでもだめなら全体を少し
  window.onresize=()=>fit();
  render();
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
