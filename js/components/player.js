/* ==========================================================
   player.js — 説明アニメーションの再生
   player(場面キー, 外から操作するか) で HTML を作り、initPlayer(要素, 始める場面, 自動で流すか) で動かす。
   initPlayer は {next, prev} を返す。章ページの「次へ」ボタンから場面を進めるのに使う
   （進められたら true、もう最後／最初なら false）
   ========================================================== */
const player=(k,ext)=>`<div class="player" data-k="${k}"><div class="stage"><svg viewBox="0 0 640 280" role="img" aria-label="説明アニメーション">${SC[k].svg}</svg></div><p class="cap" aria-live="polite"></p><div class="ctl"><button type="button" data-a="restart">最初から</button>${ext?'':'<button type="button" data-a="prev">← 戻る</button><button type="button" data-a="next" class="pri">次へ →</button>'}<button type="button" data-a="play">自動で再生</button><span class="cnt" role="img"></span></div></div>`;
let timers=[];
function initPlayer(el,start,auto){
  const sc=SC[el.dataset.k],n=sc.caps.length,svg=el.querySelector('svg');let f=Math.min(Math.max(start||1,1),n),tm=null;
  const pb=el.querySelector('[data-a=play]');
  const show=()=>{
    svg.querySelectorAll('[data-s]').forEach(x=>{const s=+x.dataset.s,e=x.dataset.e?+x.dataset.e:99;x.classList.toggle('on',f>=s&&f<=e)});
    svg.querySelectorAll('[data-at]').forEach(x=>{let t='';x.dataset.at.split('|').forEach(p=>{const i=p.indexOf(':');if(f>=+p.slice(0,i))t=p.slice(i+1)});x.style.transform=t});
    el.querySelector('.cap').textContent=sc.caps[f-1];
    // 場面の数は、数字ではなく小さな点（●○○）で見せる。読み上げソフトには「場面 2 / 9」と伝える
    const cn=el.querySelector('.cnt');cn.setAttribute('aria-label',`場面 ${f} / ${n}`);
    cn.innerHTML=Array.from({length:n},(_,i)=>`<i class="${i<f?'on':''}"></i>`).join('');el.dataset.f=f};
  // 自動再生：5.2秒ごとに次の場面へ。最後の場面で止まる
  const play=()=>{pb.textContent='一時停止';tm=setInterval(()=>{if(f>=n){stop();return}f++;show()},5200);timers.push(tm)};
  const stop=()=>{if(tm){clearInterval(tm);tm=null}pb.textContent='自動で再生'};
  el.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;
    if(a==='play'){if(tm){stop();return}if(f>=n)f=0;f++;show();play();return}
    stop();if(a==='next'&&f<n)f++;if(a==='prev'&&f>1)f--;if(a==='restart'){f=1;svg.querySelectorAll('[data-s]').forEach(x=>{x.style.transition='none';x.classList.remove('on')});svg.getBoundingClientRect();svg.querySelectorAll('[data-s]').forEach(x=>x.style.transition='')}show()});
  // 最初の描画は、入場アニメのため少し遅らせる
  setTimeout(show,60);
  if(auto&&f<n)play();
  return {
    next(){if(f>=n)return false;stop();f++;show();return true},
    prev(){if(f<=1)return false;stop();f--;show();return true}
  };
}
