/* ==========================================================
   stepper.js — 手順を1つずつ見せる
   stepper(入れる場所, 手順の配列)
   ========================================================== */
const canSpeak='speechSynthesis' in window;
function stepper(box,steps){
  let i=0;
  const r=()=>{const s=steps[i];
    box.innerHTML=`<div class="sh"><span class="sn">手順 ${i+1} / ${steps.length}</span><h3 style="margin:0">${s.h}</h3></div>
    <div class="dots" aria-label="手順を選ぶ">${steps.map((_,j)=>`<button type="button" data-j="${j}" class="${j===i?'on':''}" aria-label="手順${j+1}">${j+1}</button>`).join('')}</div>
    <div class="sgrid"><div class="sbody"><p>${s.b}</p>${s.ui&&s.ui.t?'<p class="hint">右の見本で、<b style="color:#e5533a">赤く光っている所</b>が操作する場所です。</p>':''}</div><div>${ui(s.ui)}</div></div>
    <div class="snav"><button type="button" class="sbtn" data-m="-1" ${i===0?'disabled':''}>← 前の手順</button><button type="button" class="sbtn pri" data-m="1" ${i===steps.length-1?'disabled':''}>次の手順 →</button>${canSpeak?'<button type="button" class="sbtn" data-m="speak">読み上げる</button>':''}</div>`};
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.j){i=+b.dataset.j;r();return}
    if(b.dataset.m==='speak'){try{speechSynthesis.cancel();const t=document.createElement('div');t.innerHTML=steps[i].h+'。'+steps[i].b;const u=new SpeechSynthesisUtterance(t.textContent);u.lang='ja-JP';u.rate=.9;speechSynthesis.speak(u)}catch(err){}return}
    if(b.dataset.m){i=Math.max(0,Math.min(steps.length-1,i+ +b.dataset.m));r();box.scrollIntoView({block:'start',behavior:'smooth'})}});
  r();
}
