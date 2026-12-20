/* ==========================================================
   dnd.js — 操作の練習（ドラッグ＆ドロップ）
   dnd(入れる場所, 練習キー)。練習に scene があるときは、spot.js の spotQuiz()（場所をクリックして答える形式）を使う。マウス・指どちらでもドラッグでき、タップ→タップでも置ける
   ========================================================== */
function dnd(box,key){
  const ex=DND[key];
  if(ex.scene)return spotQuiz(box,ex);   // 画面見本つきの練習は「1問ずつ、場所をクリック」で答える（spot.js）
  const isMatch=!!ex.labels;const ns=isMatch?ex.labels.length:ex.slots;
  let order=shuffle(ex.chips.map((_,i)=>i)),place=Array(ns).fill(null),sel=null,checked=false;
  const where=c=>place.indexOf(c);
  const chipH=c=>`<button type="button" class="chip${sel===c?' sel':''}" data-c="${c}">${ex.chips[c][0]}</button>`;
  const r=()=>{
    const bank=order.filter(c=>where(c)<0);
    const okAll=place.every((c,i)=>c!==null&&ex.chips[c][1]===i);
    const sc=ex.scene?ex.scene():'';
    const lab=i=>isMatch?ex.labels[i]:sc?NUM[i]:'手順 '+(i+1);
    const ph=i=>sc?`ここか、画面の${NUM[i]}へドロップ`:'ここにドロップ';
    const res=(c,i)=>checked?(c!==null&&ex.chips[c][1]===i?' good':' bad'):'';
    const slots=`<ol class="slots" aria-label="あなたの答え">${place.map((c,i)=>`<li class="slot${res(c,i)}" data-i="${i}"><span class="sl${isMatch?' enl':''}${sc?' num':''}">${lab(i)}</span>${c===null?`<span class="ph">${ph(i)}</span>`:chipH(c)}</li>`).join('')}</ol>`;
    const pane=`<div class="pane"><p class="pl">選択肢${bank.length?`（のこり ${bank.length}）<span class="sw">横にスライド →</span>`:''}</p><div class="bank" aria-label="選択肢">${bank.length?bank.map(chipH).join(''):'<span class="ph">すべて置きました。「答え合わせ」を押しましょう。</span>'}</div>
    <div class="snav"><button type="button" class="sbtn pri" data-x="check">答え合わせ</button><button type="button" class="sbtn" data-x="reset">やり直す</button><button type="button" class="sbtn" data-x="ans">正解を見る</button></div></div>`;
    box.innerHTML=`<h3>${ex.t}</h3><p class="exd">${ex.d}</p><p class="hint">${sc?'選択肢を、画面見本の <b class="dzk">①〜'+NUM[ns-1]+'</b>（赤い点線）か答え欄へドロップ。':'選択肢をつかんで枠へドロップ。'}タップ → 置き場所をタップでもOK。置いた選択肢をタップすると戻ります。</p>
    ${sc?`<div class="dndg scene"><div class="scrw"><button type="button" class="mzb"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M10 7v6M7 10h6"/></svg>拡大して見る</button><div class="scr mzoom" aria-label="画面見本">${sc}</div></div>${slots}${pane}</div>`:`<div class="dndg">${slots}${pane}</div>`}
    ${checked?`<p class="res ${okAll?'ok':'ng'}">${okAll?'正解です！よくできました。':'赤い所がちがっています。もう一度考えてみましょう。'}</p><p>${ex.x}</p>`:''}`;
    // 画面見本のドロップ先に、置いた・正解・まちがいの印をつける
    box.querySelectorAll('.dz').forEach(z=>{const i=+z.dataset.i,c=place[i];z.classList.toggle('filled',c!==null);if(checked){z.classList.add(c!==null&&ex.chips[c][1]===i?'good':'bad')}})};
  const put=(c,i)=>{const p=where(c);if(p>=0)place[p]=null;if(place[i]!==null&&p>=0)place[p]=place[i];place[i]=c;sel=null;checked=false;r()};
  box.addEventListener('click',e=>{
    if(box._drag)return;
    const x=e.target.closest('[data-x]');
    if(x){const a=x.dataset.x;if(a==='check')checked=true;if(a==='reset'){place=Array(ns).fill(null);order=shuffle(order);checked=false;sel=null}if(a==='ans'){place=Array(ns).fill(null);ex.chips.forEach((c,i)=>{if(c[1]>=0)place[c[1]]=i});checked=true}r();return}
    const ch=e.target.closest('.chip'),sl=e.target.closest('[data-i]');
    if(ch&&sl&&sel===null){place[where(+ch.dataset.c)]=null;checked=false;r();return}
    if(ch&&!sl){const c=+ch.dataset.c;sel=sel===c?null:c;r();return}
    if(sl&&sel!==null){put(sel,+sl.dataset.i)}});
  // ポインターでのドラッグ（マウス・指どちらも）
  box.addEventListener('pointerdown',e=>{const ch=e.target.closest('.chip');if(!ch||e.button>0||box._drag)return;
    const d={c:+ch.dataset.c,x:e.clientX,y:e.clientY,g:null,over:null,last:Date.now(),done:false};
    try{ch.setPointerCapture(e.pointerId)}catch(err){}
    let raf=0,vy=0;
    const loop=()=>{raf=0;if(d.done||!vy||Date.now()-d.last>1200)return;window.scrollBy(0,vy);raf=requestAnimationFrame(loop)};
    const mv=ev=>{if(ev.pointerId!==e.pointerId)return;
      if(ev.pointerType==='mouse'&&ev.buttons===0){end(ev,false);return}
      d.last=Date.now();
      if(!d.g){if(Math.hypot(ev.clientX-d.x,ev.clientY-d.y)<8)return;d.g=ch.cloneNode(true);d.g.classList.add('ghost');d.g.style.width=ch.offsetWidth+'px';document.body.appendChild(d.g);ch.style.opacity=.35;box._drag=true}
      ev.preventDefault();d.g.style.left=(ev.clientX-d.g.offsetWidth/2)+'px';d.g.style.top=(ev.clientY-d.g.offsetHeight/2)+'px';
      vy=ev.clientY<80?-8:ev.clientY>innerHeight-80?8:0;if(vy&&!raf)raf=requestAnimationFrame(loop);
      const t=document.elementFromPoint(ev.clientX,ev.clientY);const s=t&&t.closest?t.closest('[data-i]'):null;
      if(d.over&&d.over!==s)d.over.classList.remove('over');if(s&&box.contains(s)){s.classList.add('over');d.over=s}else d.over=null};
    const end=(ev,drop)=>{if(d.done)return;d.done=true;if(raf)cancelAnimationFrame(raf);raf=0;vy=0;
      document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',onUp);document.removeEventListener('pointercancel',onCancel);window.removeEventListener('blur',onCancel);
      try{ch.releasePointerCapture(e.pointerId)}catch(err){}
      if(d.g){d.g.remove();ch.style.opacity='';let s=null;
        if(drop&&ev){const t=document.elementFromPoint(ev.clientX,ev.clientY);s=t&&t.closest?t.closest('[data-i]'):null}
        if(s&&box.contains(s))put(d.c,+s.dataset.i);else r();setTimeout(()=>{box._drag=false},0)}};
    const onUp=ev=>end(ev,true),onCancel=ev=>end(ev,false);
    document.addEventListener('pointermove',mv,{passive:false});document.addEventListener('pointerup',onUp);document.addEventListener('pointercancel',onCancel);window.addEventListener('blur',onCancel)});
  r();
}
