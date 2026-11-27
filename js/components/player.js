/* ==========================================================
   player.js — 説明アニメーションの再生
   player(場面キー) で HTML を作り、initPlayer(要素) で動かす
   ========================================================== */
const player=k=>`<div class="player" data-k="${k}"><div class="stage"><svg viewBox="0 0 640 280" role="img" aria-label="説明アニメーション">${SC[k].svg}</svg></div><p class="cap" aria-live="polite"></p><div class="ctl"><button type="button" data-a="restart">最初から</button><button type="button" data-a="prev">← 戻る</button><button type="button" data-a="next" class="pri">次へ →</button><button type="button" data-a="play">自動で再生</button><span class="cnt"></span></div></div>`;
let timers=[];
function initPlayer(el){
  const sc=SC[el.dataset.k],n=sc.caps.length,svg=el.querySelector('svg');let f=1,tm=null;
  const pb=el.querySelector('[data-a=play]');
  const show=()=>{
    svg.querySelectorAll('[data-s]').forEach(x=>{const s=+x.dataset.s,e=x.dataset.e?+x.dataset.e:99;x.classList.toggle('on',f>=s&&f<=e)});
    svg.querySelectorAll('[data-at]').forEach(x=>{let t='';x.dataset.at.split('|').forEach(p=>{const i=p.indexOf(':');if(f>=+p.slice(0,i))t=p.slice(i+1)});x.style.transform=t});
    el.querySelector('.cap').textContent=sc.caps[f-1];el.querySelector('.cnt').textContent=`場面 ${f} / ${n}`};
  const stop=()=>{if(tm){clearInterval(tm);tm=null}pb.textContent='自動で再生'};
  el.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;
    if(a==='play'){if(tm){stop();return}if(f>=n)f=0;pb.textContent='一時停止';f++;show();tm=setInterval(()=>{if(f>=n){stop();return}f++;show()},5200);timers.push(tm);return}
    stop();if(a==='next'&&f<n)f++;if(a==='prev'&&f>1)f--;if(a==='restart'){f=1;svg.querySelectorAll('[data-s]').forEach(x=>{x.style.transition='none';x.classList.remove('on')});svg.getBoundingClientRect();svg.querySelectorAll('[data-s]').forEach(x=>x.style.transition='')}show()});
  // 最初の描画は、入場アニメのため少し遅らせる
  setTimeout(show,60);
}
