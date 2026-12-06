/* ==========================================================
   quiz.js — クイズ
   quiz(入れる場所, 問題の配列, 記録用キー)
   ========================================================== */
function quiz(box,qs,key){
  let i=0,score=0,items=qs.map(q=>({q,ord:shuffle(q.o.map((_,j)=>j))}));
  const r=()=>{
    if(i>=items.length){
      if(key){st.best[key]=Math.max(st.best[key]||0,score);if(key.startsWith('ch')&&score===items.length)st.done[key]=true;save()}
      const per=score/items.length;
      box.innerHTML=`<p class="qn">結果</p><p class="score">${score} / ${items.length} 問 正解</p><p>${per===1?'全問正解です！この内容はばっちりです。':per>=.6?'よくできました。まちがえた所は、手順をもう一度見ておきましょう。':'大丈夫、何度でもやり直せます。アニメと手順を見返してから、もう一度ためしてみましょう。'}</p><button type="button" class="sbtn pri" data-q="again">もう一度チャレンジ</button>`;return}
    const it=items[i];
    box.innerHTML=`<p class="qn"><span class="qb">問題 ${i+1}</span> / ${items.length}</p><p class="qq">${it.q.q}</p><div class="opts">${it.ord.map((j,k)=>`<button type="button" class="opt" data-o="${j}"><span class="ol">${'ABCD'[k]}</span><span>${it.q.o[j]}</span></button>`).join('')}</div><div class="fbw"></div>`};
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.q==='again'){i=0;score=0;items=shuffle(items).map(x=>({q:x.q,ord:shuffle(x.ord)}));r();return}
    if(b.dataset.q==='next'){i++;r();box.scrollIntoView({block:'nearest',behavior:'smooth'});return}
    if(b.dataset.o!==undefined){const it=items[i],ok=+b.dataset.o===0;if(ok)score++;
      box.querySelectorAll('.opt').forEach(o=>{o.disabled=true;if(+o.dataset.o===0)o.classList.add('ok')});if(!ok)b.classList.add('ng');
      box.querySelector('.fbw').innerHTML=`<div class="fb"><b style="color:var(${ok?'--ok':'--ng'})">${ok?'正解！':'おしい！ 正しい答えは緑の枠です。'}</b>${it.q.x}</div><div class="snav"><button type="button" class="sbtn pri" data-q="next">${i===items.length-1?'結果を見る':'次の問題 →'}</button></div>`}});
  r();
}
