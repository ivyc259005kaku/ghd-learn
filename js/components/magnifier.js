/* ==========================================================
   magnifier.js — ソフトの画面見本を大きく見る
   1) マウスを見本（.mzoom）に乗せると、その周りを「拡大鏡」で大きく見せる（メニューでオンにしたときだけ。最初はオフ）
   2) 「拡大して見る」ボタン（.mzb）で、見本全体を画面いっぱいに表示（スマホ・タブレット向け）
   見本が画面に合わせて縮んでいても、もとの大きさ×S 倍で表示する
   ========================================================== */
{
const LW=440,LH=270;      // 拡大鏡の大きさ（px）
const S=1.8;              // 拡大鏡の倍率（見本のもとの大きさに対して）
const canHover=matchMedia('(hover:hover) and (pointer:fine)').matches;
let lens=null,cur=null,clone=null;

/** 見本をコピーして、拡大用の入れ物に入れる */
const copyOf=t=>{const c=t.cloneNode(true);
  c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));c.removeAttribute('id');
  c.style.cssText=`position:absolute;left:0;top:0;width:${t.offsetWidth}px;zoom:1;margin:0;transform-origin:0 0`;
  return c};
const hide=()=>{if(lens)lens.hidden=true;cur=null};

if(canHover){
  document.addEventListener('mousemove',e=>{
    // 拡大鏡がオフのとき（最初はオフ）と、ドラッグ中は出さない（操作の練習のじゃまをしない）
    if(!document.documentElement.classList.contains('lens-on')||e.buttons||document.querySelector('.ghost')||document.querySelector('.mzm')){hide();return}
    const t=e.target.closest&&e.target.closest('.mzoom');
    if(!t){hide();return}
    if(!lens){lens=document.createElement('div');lens.className='lens';lens.setAttribute('aria-hidden','true');document.body.appendChild(lens)}
    if(t!==cur){lens.innerHTML='';clone=copyOf(t);lens.appendChild(clone);cur=t}
    const r=t.getBoundingClientRect(),z=r.width/(t.offsetWidth||1);   // z＝今どれだけ縮んで見えているか
    const lx=(e.clientX-r.left)/z,ly=(e.clientY-r.top)/z;               // もとの大きさでのマウスの位置
    clone.style.transform=`translate(${LW/2-lx*S}px,${LH/2-ly*S}px) scale(${S})`;
    // 置き場所：マウスの右上。はみ出すときは反対側へ
    let x=e.clientX+28,y=e.clientY-LH-28;
    if(x+LW>innerWidth-8)x=e.clientX-LW-28;
    if(y<8)y=e.clientY+28;
    if(y+LH>innerHeight-8)y=Math.max(8,innerHeight-LH-8);
    lens.style.left=Math.max(8,x)+'px';lens.style.top=y+'px';lens.hidden=false;
  },{passive:true});
  document.addEventListener('mouseleave',hide);
  window.addEventListener('scroll',hide,true);
}

/* 「拡大して見る」：見本全体を画面いっぱいに */
const closeM=()=>{const m=document.querySelector('.mzm');if(m)m.remove()};
document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('.mzb');
  if(b){const t=b.parentElement.querySelector('.mzoom');if(!t)return;hide();closeM();
    const W=t.offsetWidth,H=t.offsetHeight,k=Math.min(innerWidth*.94/W,(innerHeight-110)/H,2.4);
    const m=document.createElement('div');m.className='mzm';m.setAttribute('role','dialog');m.setAttribute('aria-label','見本を拡大');
    m.innerHTML=`<div class="mzh"><span>見本を拡大しています</span><button type="button" class="mzc">とじる ✕</button></div><div class="mzv" style="width:${W*k}px;height:${H*k}px"></div>`;
    const c=copyOf(t);c.style.transform=`scale(${k})`;m.querySelector('.mzv').appendChild(c);
    document.body.appendChild(m);m.querySelector('.mzc').focus();return}
  if(e.target.closest&&(e.target.closest('.mzc')||e.target.classList.contains('mzm')))closeM();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
window.addEventListener('hashchange',()=>{closeM();hide()});
}
