/* ==========================================================
   scenes.js — 説明アニメーションの中身（データ）
   場面キー（A,S,R,B,C,D,E,T）ごとに caps（字幕）と svg（絵）を持つ。
   SVG の要素に data-s="3" → 3場面目から表示、data-e="4" → 4場面目まで表示、
   data-at="4:translate(10px,0)" → 4場面目でその位置へ動く
   ========================================================== */
/* 矢印の先（色ごと）：ar＝黒、arG＝緑、arC＝赤、arB＝青 */
const MK='<defs>'+[['ar','var(--ink)'],['arG','var(--g)'],['arC','var(--c)'],['arB','#2f6fd6']].map(([id,c])=>`<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:${c}"/></marker>`).join('')+'</defs>';
const pc=(x,y)=>`<rect x="${x}" y="${y}" width="150" height="100" rx="10" class="pf k"/><rect x="${x+62}" y="${y+100}" width="26" height="16" class="inkf"/><rect x="${x+35}" y="${y+114}" width="80" height="8" rx="4" class="inkf"/>`;
const cloud=(cx,cy)=>`<path d="M${cx-62} ${cy+28}a30 30 0 0 1 18-48a42 42 0 0 1 78-8a32 32 0 0 1 32 56z" class="lf k"/>`;
const SC={
A:{caps:[
"あなたは、パソコンのフォルダで、ファイルを作ったり直したりします。",
"GitHub（ギットハブ）は、インターネット上の「倉庫」です。預けると、ほかの人とも共有できます。",
"パソコンと倉庫のやりとりには、本当は Git（ギット）という英語の命令が必要です。これはむずかしい……。",
"そこで GitHub Desktop の出番です。むずかしい命令を「ボタン」に変えてくれるアプリです。",
"役割①「見張り役」：変わったファイルを自動で見つけて、一覧にしてくれます。",
"役割②「記録係」：「Commit」を押すと、今の状態をセーブポイントとして記録します。",
"役割③「運び役（送る）」：「Push」を押すと、記録を倉庫（GitHub）へ送ります。",
"役割③「運び役（受け取る）」：「Pull」を押すと、倉庫の新しい記録（仲間の変更など）を受け取ります。",
"まとめ：GitHub Desktop は「①見張る ②記録する ③運ぶ」をボタンでしてくれる、橋渡し役です。"],
svg:MK+`<g data-s="1">${pc(16,40)}<path d="M50 70h24l8 8h40v40H50z" class="yf"/><text x="91" y="186" text-anchor="middle" class="tb ts">あなたのパソコン</text></g>
<g data-s="2">${cloud(548,70)}<text x="548" y="132" text-anchor="middle" class="tb ts">GitHub（倉庫）</text></g>
<g data-s="3" data-e="3"><rect x="236" y="64" width="196" height="96" rx="8" style="fill:#1f2328"/><text x="250" y="92" class="ts" style="fill:#7ee787;font-family:ui-monospace,Consolas,monospace">$ git add .</text><text x="250" y="116" class="ts" style="fill:#7ee787;font-family:ui-monospace,Consolas,monospace">$ git commit -m</text><text x="250" y="140" class="ts" style="fill:#7ee787;font-family:ui-monospace,Consolas,monospace">$ git push</text><text x="334" y="190" text-anchor="middle" class="tb tc">むずかしい英語の命令…</text></g>
<g data-s="4"><rect x="262" y="40" width="144" height="168" rx="14" class="gf"/><text x="334" y="66" text-anchor="middle" class="ts tw tb">GitHub Desktop</text>
<rect x="278" y="80" width="112" height="30" rx="6" class="wf"/><text x="334" y="101" text-anchor="middle" class="ts tb" style="fill:#0969da">Commit</text>
<rect x="278" y="120" width="112" height="30" rx="6" class="wf"/><text x="334" y="141" text-anchor="middle" class="ts tb" style="fill:#0969da">Push ↑</text>
<rect x="278" y="160" width="112" height="30" rx="6" class="wf"/><text x="334" y="181" text-anchor="middle" class="ts tb" style="fill:#0969da">Pull ↓</text></g>
<text x="334" y="232" text-anchor="middle" class="ts tm" data-s="4" data-e="4">命令をボタンに変えるアプリ</text>
<g data-s="5" style="color:var(--g)"><path d="M168 84H256" fill="none" stroke="var(--g)" stroke-width="5" class="draw" data-s="5" marker-end="url(#arG)"/><text x="212" y="72" text-anchor="middle" class="ts" style="fill:var(--g);font-weight:700">変更を発見</text>
<g transform="translate(196 96)"><rect width="30" height="36" rx="3" class="wf k"/><text x="15" y="25" text-anchor="middle" class="ts tb" style="fill:#1a7f37">+</text></g></g>
<rect x="272" y="74" width="124" height="42" rx="9" fill="none" stroke="var(--c)" stroke-width="4" data-s="6" data-e="6"/>
<g data-s="6"><path d="M24 236H160" class="ln"/><circle cx="50" cy="236" r="9" class="gf"/><circle cx="92" cy="236" r="9" class="gf"/><circle cx="134" cy="236" r="11" class="cf"/><text x="92" y="268" text-anchor="middle" class="ts tb">記録（セーブポイント）</text>
<path d="M272 96C220 96 200 200 146 226" fill="none" stroke="var(--c)" stroke-width="4" stroke-dasharray="6 6"/></g>
<rect x="272" y="114" width="124" height="42" rx="9" fill="none" stroke="var(--c)" stroke-width="4" data-s="7" data-e="7"/>
<g data-s="7" style="color:var(--c)"><path d="M408 135C450 135 456 92 488 92" class="lc draw" data-s="7" marker-end="url(#arC)" style="stroke-width:5"/><text x="458" y="86" text-anchor="middle" class="ts tc">送る</text></g>
<g data-s="7" data-at="7:translate(420px,-62px)"><rect x="104" y="108" width="28" height="34" rx="3" class="c2f k"/></g>
<rect x="272" y="154" width="124" height="42" rx="9" fill="none" stroke="#2f6fd6" stroke-width="4" data-s="8" data-e="8"/>
<g data-s="8" style="color:#2f6fd6"><path d="M490 102C462 150 452 175 410 175" fill="none" stroke="#2f6fd6" stroke-width="5" class="draw" data-s="8" marker-end="url(#arB)"/><text x="452" y="204" text-anchor="middle" class="ts" style="fill:#2f6fd6;font-weight:700">受け取る</text>
<path d="M258 175H176" fill="none" stroke="#2f6fd6" stroke-width="5" class="draw" data-s="8" marker-end="url(#arB)"/></g>
<g data-s="8" data-at="8:translate(-412px,34px)"><rect x="540" y="58" width="28" height="34" rx="3" class="bf"/></g>
<g data-s="9"><circle cx="212" cy="46" r="13" class="gf"/><text x="212" y="52" text-anchor="middle" class="ts tw tb">1</text><circle cx="232" cy="236" r="13" class="cf"/><text x="232" y="242" text-anchor="middle" class="ts tw tb">2</text><circle cx="430" cy="108" r="13" class="cf"/><text x="430" y="114" text-anchor="middle" class="ts tw tb">3</text><circle cx="508" cy="176" r="13" class="bf"/><text x="508" y="182" text-anchor="middle" class="ts tw tb">3</text></g>`},
R:{caps:[
"まずは、パソコンの中にプロジェクト用の「箱」を作ります。この箱を「リポジトリ」と呼びます。",
"File → New repository で、箱ができました。中には説明書きのファイル README（リードミー）が入っています。",
"「Publish repository（公開する）」を押すと……",
"GitHub にも同じ箱ができます。鍵マークは「自分だけが見られる（非公開）」というしるしです。"],
svg:MK+`<g data-s="1">${pc(20,50)}<text x="95" y="210" text-anchor="middle" class="tb">あなたのパソコン</text></g>
<g data-s="2"><rect x="44" y="66" width="102" height="70" rx="8" class="lf k"/><text x="95" y="88" text-anchor="middle" class="ts tb">my-first-repo</text><rect x="80" y="96" width="30" height="34" rx="3" class="wf k"/><text x="95" y="38" text-anchor="middle" class="ts tc">箱（リポジトリ）</text></g>
<g data-s="3" style="color:var(--c)"><path d="M200 110L400 110" class="lc draw" marker-end="url(#arC)" data-s="3"/><text x="300" y="92" text-anchor="middle" class="ts tc">Publish repository</text></g>
<g data-s="4">${cloud(520,90)}<rect x="478" y="70" width="84" height="54" rx="8" class="pf k"/><rect x="507" y="80" width="26" height="30" rx="3" class="wf k"/><text x="520" y="160" text-anchor="middle" class="tb">GitHub にも同じ箱</text><g transform="translate(560 40)"><rect x="0" y="12" width="26" height="20" rx="4" class="cf"/><path d="M6 12v-5a7 7 0 0 1 14 0v5" fill="none" stroke="var(--c)" stroke-width="3"/></g><text x="520" y="190" text-anchor="middle" class="ts tm">鍵マーク＝非公開</text></g>`},
B:{caps:[
"README.md に1行書き足して、保存しました（緑の行）。",
"GitHub Desktop の「Changes」に、変わったファイルが自動で出ます。",
"「Summary」欄に、何をしたかを短く書きます。例：「自己紹介を追加」",
"「Commit to main」を押すと、今の状態が記録されます。これがコミットです。",
"コミットした記録は、まだパソコンの中だけにあります。GitHub には届いていません。送るのは、次の章の「Push」です。"
],
svg:`<g data-s="1"><rect x="20" y="24" width="170" height="226" rx="8" class="wf k"/><text x="34" y="52" class="ts tb" style="fill:#1f2328">README.md</text><rect x="34" y="70" width="130" height="10" rx="3" class="gr"/><rect x="34" y="92" width="110" height="10" rx="3" class="gr"/><rect x="34" y="114" width="140" height="10" rx="3" class="gr"/><rect x="30" y="136" width="150" height="24" rx="4" style="fill:#c8f0d3"/><text x="38" y="154" class="ts" style="fill:#1a7f37">+ はじめまして</text></g>
<g data-s="2"><rect x="214" y="24" width="190" height="104" rx="8" class="pf k"/><text x="228" y="52" class="ts tb">Changes 1</text><rect x="228" y="70" width="18" height="18" rx="3" class="bf"/><path d="M232 79l4 4l7-8" fill="none" stroke="#fff" stroke-width="2.5"/><text x="254" y="85" class="ts">README.md</text></g>
<g data-s="3"><rect x="214" y="140" width="190" height="34" rx="6" class="wf k"/><text x="224" y="163" class="ts" style="fill:#1f2328">自己紹介を追加</text><rect x="214" y="184" width="190" height="40" rx="8" class="bf"/><text x="309" y="210" text-anchor="middle" class="ts tw tb">Commit to main</text></g>
<rect x="208" y="178" width="202" height="52" rx="12" fill="none" stroke="var(--c)" stroke-width="4" data-s="4" data-e="4"/>
<g data-s="4"><g transform="translate(441 54) scale(.16)">${pc(0,0)}</g><text x="453" y="94" text-anchor="middle" class="ts tb">パソコン</text>
<g transform="translate(452 194) scale(.24)">${cloud(0,0)}</g><text x="453" y="232" text-anchor="middle" class="ts tb">GitHub</text>
<path d="M496 70H630" class="lg"/><circle cx="520" cy="70" r="13" class="gf"/><circle cx="580" cy="70" r="13" class="cf"/><text x="580" y="108" text-anchor="middle" class="ts">自己紹介を追加</text>
<path d="M496 200H630" class="lg"/><circle cx="520" cy="200" r="13" class="gf"/><path d="M425 140H632" stroke="#aab8b0" stroke-width="1.5" stroke-dasharray="6 6"/></g>
<g data-s="5"><circle cx="580" cy="200" r="13" fill="none" stroke="var(--c)" stroke-width="3" stroke-dasharray="5 4"/><text x="568" y="244" text-anchor="middle" class="ts tc">まだ届いていない</text></g>`},
C:{caps:[
"上がパソコン、下が GitHub です。赤い丸は、パソコンにだけある「まだ送っていない記録」です。",
"「Push origin」を押すと、記録が GitHub へ送られます。",
"送れました。パソコンと GitHub が同じ形になりました。",
"仲間が、GitHub へ新しい記録（青）を送りました。あなたのパソコンには、まだありません。",
"「Fetch origin」で見に行くと、ボタンが「Pull origin ↓1」に変わります。",
"「Pull origin」を押すと、仲間の記録があなたのパソコンにも入ります。"
],
svg:`<g data-s="1"><path d="M10 178H630" stroke="#aab8b0" stroke-width="1.5" stroke-dasharray="6 6"/>
<g transform="translate(34 92) scale(.2)">${pc(0,0)}</g><text x="49" y="146" text-anchor="middle" class="ts tb">パソコン</text>
<g transform="translate(46 228) scale(.3)">${cloud(0,0)}</g><text x="49" y="268" text-anchor="middle" class="ts tb">GitHub</text>
<path d="M100 120H620" class="lg"/><circle cx="160" cy="120" r="13" class="gf"/><circle cx="230" cy="120" r="13" class="gf"/><circle cx="300" cy="120" r="13" class="cf"/>
<path d="M100 250H620" class="lg"/><circle cx="160" cy="250" r="13" class="gf"/><circle cx="230" cy="250" r="13" class="gf"/></g>
<text x="300" y="92" text-anchor="middle" class="ts tc" data-s="1" data-e="2">まだ送っていない</text>
<g data-s="2"><path d="M300 136V222" class="lc draw" data-s="2"/><polygon points="288,220 312,220 300,238" class="cf"/><text x="314" y="196" class="ts tc">Push origin</text></g>
<g data-s="2" data-at="3:translate(0,130px)"><circle cx="300" cy="120" r="13" class="cf"/></g>
<g data-s="4"><circle cx="420" cy="250" r="13" class="bf"/><text x="420" y="226" text-anchor="middle" class="ts" style="fill:#2f6fd6">仲間の記録</text></g>
<g data-s="5" data-e="5"><rect x="460" y="36" width="150" height="34" rx="17" class="bf"/><text x="535" y="59" text-anchor="middle" class="ts tw tb">Pull origin ↓1</text></g>
<g data-s="6"><path d="M480 234V146" fill="none" stroke="#2f6fd6" stroke-width="6" class="draw" data-s="6"/><polygon points="468,148 492,148 480,130" class="bf"/><text x="494" y="196" class="ts" style="fill:#2f6fd6;font-weight:700">Pull origin</text></g>
<g data-s="6" data-at="6:translate(0,-130px)"><circle cx="420" cy="250" r="13" class="bf"/></g>`},
D:{caps:[
"上がパソコン、下が GitHub です。緑の線が本流の「main」、丸はコミット（セーブポイント）です。今は、どちらも同じ形です。",
"パソコンで、作業用の枝（ブランチ）を作ってコミットします。main には影響しないので、本流は安全です。",
"Push すると、GitHub にも同じ枝が届きます。",
"GitHub の上で、枝を main に合流させます。これが「マージ」です（くわしくは第7章）。",
"Pull すると、パソコンの main にもマージが届きます。これで、パソコンと GitHub が同じ形にそろいました。"
],
svg:`<g data-s="1"><path d="M10 178H630" stroke="#aab8b0" stroke-width="1.5" stroke-dasharray="6 6"/>
<g transform="translate(34 92) scale(.2)">${pc(0,0)}</g><text x="49" y="146" text-anchor="middle" class="ts tb">パソコン</text>
<g transform="translate(46 228) scale(.3)">${cloud(0,0)}</g><text x="49" y="268" text-anchor="middle" class="ts tb">GitHub</text>
<path d="M100 120H620" class="lg"/><circle cx="140" cy="120" r="13" class="gf"/><circle cx="210" cy="120" r="13" class="gf"/><text x="100" y="102" class="ts tm">main</text>
<path d="M100 250H620" class="lg"/><circle cx="140" cy="250" r="13" class="gf"/><circle cx="210" cy="250" r="13" class="gf"/><text x="100" y="232" class="ts tm">main</text></g>
<path d="M210 120C250 120 250 70 290 70H420" class="lc draw" data-s="2"/>
<g data-s="2"><circle cx="320" cy="70" r="13" class="cf"/><circle cx="390" cy="70" r="13" class="cf"/><text x="290" y="46" class="tb tc">add-profile（作業用の枝）</text></g>
<g data-s="3" style="color:var(--c)"><path d="M355 84V180" class="lc draw" data-s="3"/><polygon points="343,178 367,178 355,196" class="cf"/><text x="368" y="150" class="ts tc">Push</text></g>
<path d="M210 250C250 250 250 200 290 200H420" class="lc draw" data-s="3"/>
<g data-s="3"><circle cx="320" cy="200" r="13" class="cf"/><circle cx="390" cy="200" r="13" class="cf"/></g>
<path d="M420 200C455 200 455 250 480 250" class="lc draw" data-s="4"/>
<g data-s="4"><circle cx="480" cy="250" r="20" fill="none" stroke="var(--c)" stroke-width="4"/><circle cx="480" cy="250" r="13" class="gf"/><text x="506" y="226" class="tb">マージ</text></g>
<g data-s="5"><path d="M600 238V148" fill="none" stroke="#2f6fd6" stroke-width="6" class="draw" data-s="5"/><polygon points="588,150 612,150 600,132" class="bf"/><text x="586" y="196" text-anchor="end" class="ts" style="fill:#2f6fd6;font-weight:700">Pull</text></g>
<path d="M420 70C455 70 455 120 480 120" class="lc draw" data-s="5"/>
<g data-s="5"><circle cx="480" cy="120" r="20" fill="none" stroke="var(--c)" stroke-width="4"/><circle cx="480" cy="120" r="13" class="gf"/></g>`},
E:{caps:[
"ブランチ add-profile でコミットし、Push しました。ここからがプルリクエスト（PR）です。",
"「Create Pull Request」を押すと、ブラウザで GitHub が開きます。",
"大事なのは「base ← compare」の向きです。add-profile の変更を main に入れる、という意味です。",
"タイトルと説明を書いて、「Create pull request」を押します。",
"「Files changed」タブで、変わった中身を確かめます。",
"「直して」と言われたら、同じブランチで直して Push。PR に自動で追加されます。",
"「Merge pull request」→「Confirm merge」の2回押しで合流します。",
"「Merged」になれば完了です。最後に、パソコンも main に切り替えて Pull します。"
],
svg:MK+`<g data-s="1" data-e="1"><path d="M30 200H610" class="lg"/><circle cx="80" cy="200" r="13" class="gf"/><circle cx="170" cy="200" r="13" class="gf"/><text x="30" y="246" class="tb">main（本流）</text>
<path d="M170 200C215 200 220 110 270 110H450" class="lc"/><circle cx="310" cy="110" r="13" class="cf"/><circle cx="410" cy="110" r="13" class="cf"/><text x="270" y="84" class="tb tc">add-profile（作業用の枝）</text>
<text x="470" y="116" class="ts tm">Push 済み</text></g>
<g data-s="2" data-e="2"><rect x="30" y="40" width="280" height="200" rx="10" class="pf k"/><rect x="31" y="41" width="278" height="44" rx="9" style="fill:#24292f"/><text x="46" y="58" style="fill:#9aa4ae;font-size:12px">Current branch</text><text x="46" y="77" class="ts tb tw">add-profile</text>
<text x="170" y="122" text-anchor="middle" class="ts tm">No local changes</text><rect x="74" y="144" width="192" height="52" rx="10" fill="none" stroke="var(--c)" stroke-width="4"/><rect x="80" y="150" width="180" height="40" rx="8" class="bf"/><text x="170" y="176" text-anchor="middle" class="ts tw tb">Create Pull Request</text><text x="170" y="226" text-anchor="middle" class="ts tb">GitHub Desktop</text>
<path d="M318 170H400" class="lc draw" data-s="2" data-e="2" marker-end="url(#arC)"/><rect x="410" y="60" width="200" height="150" rx="10" class="wf k"/><path d="M410 88H610" class="ln" style="stroke-width:2"/><text x="424" y="80" style="fill:#57606a;font-size:13px">github.com</text><text x="424" y="120" class="ts tb" style="fill:#1f2328">Open a pull</text><text x="424" y="144" class="ts tb" style="fill:#1f2328">request</text><text x="510" y="236" text-anchor="middle" class="ts tb">ブラウザ</text></g>
<g data-s="3" data-e="3"><rect x="30" y="26" width="580" height="228" rx="12" class="pf k"/><text x="54" y="60" class="tb">Open a pull request</text>
<rect x="60" y="88" width="200" height="50" rx="25" class="lf k"/><text x="160" y="119" text-anchor="middle" class="tb">base: main</text>
<text x="300" y="124" text-anchor="middle" class="tc" style="font-size:34px">←</text>
<rect x="340" y="88" width="240" height="50" rx="25" class="c2f k"/><text x="460" y="119" text-anchor="middle" class="tb tc">compare: add-profile</text>
<text x="160" y="160" text-anchor="middle" class="ts tm">入れる先（本流）</text><text x="460" y="160" text-anchor="middle" class="ts tm">入れたい変更（枝）</text>
<text x="320" y="200" text-anchor="middle" class="tb">add-profile の変更を → main に入れる</text><text x="320" y="232" text-anchor="middle" class="ts tc">向きが逆なら、base の ▼ で main を選び直す</text></g>
<g data-s="4" data-e="4"><rect x="30" y="26" width="580" height="228" rx="12" class="pf k"/><text x="54" y="54" class="ts tm">タイトル（何をしたか）</text><rect x="54" y="62" width="532" height="38" rx="6" class="wf k"/><text x="68" y="87" class="ts" style="fill:#1f2328">プロフィールに趣味を追加</text>
<text x="54" y="124" class="ts tm">説明（なぜ・どこを見てほしいか）</text><rect x="54" y="132" width="532" height="56" rx="6" class="wf k"/><text x="68" y="157" class="ts" style="fill:#1f2328">README に趣味を1行足しました。</text><text x="68" y="179" class="ts" style="fill:#1f2328">言い回しを見てください。</text>
<rect x="394" y="198" width="192" height="46" rx="10" fill="none" stroke="var(--c)" stroke-width="4"/><rect x="400" y="203" width="180" height="36" rx="8" style="fill:#1f883d"/><text x="490" y="227" text-anchor="middle" class="ts tw tb">Create pull request</text></g>
<g data-s="5" data-e="5"><rect x="30" y="26" width="580" height="228" rx="12" class="pf k"/><text x="54" y="60" class="tb">プロフィールに趣味を追加 #1</text>
<text x="54" y="98" class="ts tm">Conversation</text><text x="190" y="98" class="ts tm">Commits</text><text x="290" y="98" class="ts tb tc">Files changed</text><rect x="286" y="106" width="112" height="4" class="cf"/><path d="M40 110H600" stroke="var(--line)" stroke-width="2"/>
<rect x="54" y="126" width="532" height="104" rx="6" class="wf k"/><text x="68" y="152" style="fill:#57606a;font-size:13px">README.md</text><text x="68" y="180" class="ts" style="fill:#1f2328">  はじめまして。山田です。</text><rect x="56" y="192" width="528" height="30" style="fill:#dafbe1"/><text x="68" y="213" class="ts tb" style="fill:#1a7f37">+ 趣味は写真です。</text></g>
<g data-s="6" data-e="6"><text x="40" y="34" class="ts tm">仲間（レビューする人）のコメント</text><rect x="40" y="44" width="310" height="70" rx="12" class="wf k"/><text x="56" y="72" class="ts" style="fill:#1f2328">「写真」を「カメラ」に</text><text x="56" y="98" class="ts" style="fill:#1f2328">直してもらえますか？</text>
<path d="M30 210H600" class="lc"/><circle cx="110" cy="210" r="13" class="cf"/><circle cx="210" cy="210" r="13" class="cf"/><circle cx="330" cy="210" r="16" class="cf" stroke="#fff" stroke-width="3"/><text x="30" y="250" class="ts tc tb">add-profile</text><text x="330" y="250" text-anchor="middle" class="ts tb">直してコミット → Push</text>
<path d="M196 118C220 160 290 170 322 190" class="lc draw" data-s="6" data-e="6" marker-end="url(#arC)" style="stroke-width:4"/>
<text x="390" y="150" class="tb" style="fill:var(--g)">PR に自動で追加される</text><text x="390" y="176" class="ts tm">（PR は作り直さない）</text></g>
<g data-s="7" data-e="7"><text x="140" y="38" text-anchor="middle" class="ts tm">1回目</text><rect x="40" y="46" width="200" height="40" rx="8" style="fill:#1f883d"/><text x="140" y="72" text-anchor="middle" class="ts tw tb">Merge pull request</text>
<path d="M246 66H280" class="ln" marker-end="url(#ar)"/><text x="370" y="38" text-anchor="middle" class="ts tm">2回目（確定）</text><rect x="290" y="46" width="160" height="40" rx="8" style="fill:#1f883d"/><text x="370" y="72" text-anchor="middle" class="ts tw tb">Confirm merge</text>
<text x="468" y="62" class="tc" style="font-size:13px;font-weight:700">※ Close pull request は</text><text x="468" y="82" class="tc" style="font-size:13px;font-weight:700">合流しないで閉じるだけ</text>
<path d="M30 210H610" class="lg"/><circle cx="80" cy="210" r="13" class="gf"/><path d="M110 210C150 210 150 140 200 140H330" class="lc"/><circle cx="230" cy="140" r="11" class="cf"/><circle cx="300" cy="140" r="11" class="cf"/>
<path d="M330 140C390 140 390 210 430 210" class="lc draw" data-s="7" data-e="7"/><circle cx="430" cy="210" r="22" fill="none" stroke="var(--c)" stroke-width="4"/><circle cx="430" cy="210" r="15" class="gf"/><text x="470" y="250" class="tb" style="fill:var(--g)">main に合流！</text></g>
<g data-s="8"><rect x="40" y="40" width="120" height="36" rx="18" style="fill:#8250df"/><text x="100" y="64" text-anchor="middle" class="ts tw tb">Merged</text><rect x="176" y="40" width="140" height="36" rx="8" class="wf k"/><text x="246" y="64" text-anchor="middle" class="ts tb" style="fill:#1f2328">Delete branch</text><text x="330" y="64" class="ts tm">← 枝を片付け</text>
${cloud(150,170)}<text x="150" y="232" text-anchor="middle" class="ts tb">GitHub（main）</text>${pc(450,110)}<text x="525" y="264" text-anchor="middle" class="ts tb">あなたのパソコン</text>
<path d="M240 176H440" fill="none" stroke="#2f6fd6" stroke-width="5" class="draw" data-s="8" marker-end="url(#arB)"/><text x="340" y="164" text-anchor="middle" style="fill:#2f6fd6;font-weight:700;font-size:14px">main に切り替えて</text><text x="340" y="204" text-anchor="middle" style="fill:#2f6fd6;font-weight:700;font-size:14px">Fetch → Pull origin</text></g>`},
S:{caps:[
"ブラウザで github.com を開き、「Sign up」で登録します。",
"メールに届いた「確認コード」を入力すると、アカウントのできあがりです。",
"desktop.github.com から GitHub Desktop をダウンロードして、パソコンに入れます。",
"アプリの「Sign in to GitHub.com」→ ブラウザの「Authorize desktop」で、アプリとアカウントがつながります。",
"名前とメールを確かめて「Finish」。これで準備完了です。"
],
svg:MK+`<g data-s="1"><rect x="20" y="30" width="230" height="160" rx="10" class="pf k"/><path d="M20 60H250" class="ln" style="stroke-width:2"/><text x="36" y="51" class="ts">github.com</text><text x="135" y="216" text-anchor="middle" class="tb ts">ブラウザ</text></g>
<g data-s="1" data-e="3"><rect x="38" y="78" width="90" height="34" rx="8" class="lf k"/><text x="83" y="101" text-anchor="middle" class="ts">Sign in</text>
<rect x="140" y="78" width="92" height="34" rx="8" class="cf"/><text x="186" y="101" text-anchor="middle" class="ts tw tb">Sign up</text></g>
<rect x="38" y="128" width="194" height="40" rx="6" class="wf k" data-s="2"/>
<g data-s="2" data-e="2"><rect x="300" y="40" width="112" height="74" rx="6" class="wf k"/><path d="M300 40l56 40l56-40" fill="none" stroke="var(--ink)" stroke-width="2"/><text x="356" y="136" text-anchor="middle" class="ts tb">メール</text></g>
<g data-s="2" data-at="2:translate(-262px,78px)"><rect x="312" y="56" width="88" height="26" rx="4" class="c2f"/><text x="356" y="74" text-anchor="middle" class="ts tc">12345678</text></g>
<g data-s="3">${pc(460,100)}<rect x="500" y="118" width="70" height="56" rx="10" class="gf"/><text x="535" y="151" text-anchor="middle" class="ts tw tb">Desktop</text><text x="535" y="258" text-anchor="middle" class="tb ts">あなたのパソコン</text></g>
<g data-s="3" data-e="3" style="color:var(--c)"><path d="M256 150H450" class="lc draw" data-s="3" data-e="3" marker-end="url(#arC)"/><text x="352" y="138" text-anchor="middle" class="ts tc">ダウンロード</text></g>
<g data-s="4" data-e="4" style="color:var(--c)"><path d="M535 96C535 24 330 6 258 42" class="lc draw" data-s="4" data-e="4" marker-end="url(#arC)"/><text x="400" y="26" text-anchor="middle" class="ts tc">Sign in</text></g>
<g data-s="4"><rect x="38" y="78" width="194" height="34" rx="8" style="fill:#1f883d"/><text x="135" y="101" text-anchor="middle" class="ts tw tb">Authorize desktop</text></g>
<g data-s="5"><rect x="290" y="96" width="150" height="104" rx="10" class="pf k"/><text x="305" y="122" class="ts tb">Configure Git</text><text x="305" y="146" class="ts tm">Name / Email</text><rect x="325" y="160" width="80" height="28" rx="6" class="bf"/><text x="365" y="180" text-anchor="middle" class="ts tw tb">Finish</text><text x="535" y="80" text-anchor="middle" class="tb" style="fill:var(--g)">準備完了！</text></g>`},
T:{caps:[
"あなた（左）と仲間（右）が、同じファイルの同じ行を、別々に書き変えました。",
"合流させると、2つがぶつかります。これが「コンフリクト」です。こわれたわけではありません。",
"ファイルを開くと、<<<<<<< と >>>>>>> の印の間に、2つの書き方が並んでいます。",
"残したい方を決めて、もう片方と印の行を消し、保存します。",
"「Continue merge」を押せば完了です。不安なときは「Abort merge」で、始める前に戻せます。"
],
svg:`<g data-s="1" data-e="2"><text x="110" y="30" text-anchor="middle" class="tb">あなた</text><rect x="20" y="42" width="180" height="104" rx="8" class="wf k"/><text x="34" y="66" class="ts tb" style="fill:#1f883d">README.md</text><rect x="30" y="84" width="160" height="34" rx="4" class="c2f"/><text x="40" y="107" class="ts" style="fill:#1f2328">こんにちは！</text>
<text x="530" y="30" text-anchor="middle" class="tb">仲間</text><rect x="440" y="42" width="180" height="104" rx="8" class="wf k"/><text x="454" y="66" class="ts tb" style="fill:#1f883d">README.md</text><rect x="450" y="84" width="160" height="34" rx="4" class="c2f"/><text x="460" y="107" class="ts" style="fill:#1f2328">こんばんは</text>
<text x="320" y="106" text-anchor="middle" class="ts tm">← 同じ行 →</text></g>
<g data-s="2" data-e="2"><path d="M110 150C110 205 250 214 300 214" class="lc draw" data-s="2"/><path d="M530 150C530 205 390 214 340 214" class="lc draw" data-s="2"/><path d="M326 188l-18 28h16l-10 26l26-34h-16l12-20z" class="cf"/><text x="320" y="266" text-anchor="middle" class="tb tc">コンフリクト！</text></g>
<g data-s="3"><rect x="150" y="24" width="340" height="190" rx="8" class="wf k"/><text x="166" y="48" class="ts tb" style="fill:#1f883d">README.md</text>
<g data-s="3" data-e="3" style="font-family:ui-monospace,Consolas,monospace"><text x="170" y="78" class="ts tc">&lt;&lt;&lt;&lt;&lt;&lt;&lt; あなた</text><text x="170" y="138" class="ts tc">=======</text><text x="170" y="168" class="ts" style="fill:#1f2328">こんばんは</text><text x="170" y="198" class="ts tc">&gt;&gt;&gt;&gt;&gt;&gt;&gt; 仲間</text></g>
<text x="170" y="108" class="ts tb" style="fill:#1f2328">こんにちは！</text></g>
<g data-s="4"><path d="M290 100l8 8l16-18" fill="none" stroke="var(--g)" stroke-width="4"/><text x="322" y="108" class="ts" style="fill:var(--g)">これを残す</text></g>
<g data-s="5"><rect x="245" y="228" width="150" height="38" rx="8" class="bf"/><text x="320" y="253" text-anchor="middle" class="ts tw tb">Continue merge</text><text x="410" y="253" class="ts" style="fill:var(--g)">完了</text></g>`}
};
