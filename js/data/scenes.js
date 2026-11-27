/* ==========================================================
   scenes.js — 説明アニメーションの中身（データ）
   場面キー（A,R,B,C,D,E）ごとに caps（字幕）と svg（絵）を持つ。
   SVG の要素に data-s="3" → 3場面目から表示、data-e="4" → 4場面目まで表示、
   data-at="4:translate(10px,0)" → 4場面目でその位置へ動く
   ========================================================== */
const MK='<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>';
const pc=(x,y)=>`<rect x="${x}" y="${y}" width="150" height="100" rx="10" class="pf k"/><rect x="${x+62}" y="${y+100}" width="26" height="16" class="inkf"/><rect x="${x+35}" y="${y+114}" width="80" height="8" rx="4" class="inkf"/>`;
const cloud=(cx,cy)=>`<path d="M${cx-62} ${cy+28}a30 30 0 0 1 18-48a42 42 0 0 1 78-8a32 32 0 0 1 32 56z" class="lf k"/>`;
const SC={
A:{caps:[
"これは、あなたのパソコンです。作っているファイルは、パソコンの中の「フォルダ」に入っています。",
"GitHub（ギットハブ）は、インターネット上にある「倉庫」です。ファイルを預けておけます。",
"GitHub Desktop（ギットハブ・デスクトップ）は、パソコンと倉庫をつなぐアプリです。むずかしい命令を打たなくても、ボタンを押すだけで出し入れできます。",
"パソコンのファイルを倉庫へ送ることを「プッシュ（押し出す）」と言います。",
"倉庫にあれば、別のパソコンからも同じものを取り出せます。最初の1回は「クローン（複製）」、そのあとは「プル（引っぱる）」で最新にします。"],
svg:MK+`<g data-s="1">${pc(30,60)}<path d="M70 92h26l8 9h40v44H70z" class="yf"/><text x="105" y="222" text-anchor="middle" class="tb">あなたのパソコン</text></g>
<g data-s="2">${cloud(520,70)}<text x="520" y="132" text-anchor="middle" class="tb">GitHub（倉庫）</text></g>
<g data-s="3"><path d="M182 112L252 128" class="dash"/><path d="M390 122L452 92" class="dash"/><rect x="252" y="92" width="138" height="72" rx="12" class="gf"/><text x="321" y="122" text-anchor="middle" class="tw tb ts">GitHub</text><text x="321" y="146" text-anchor="middle" class="tw tb ts">Desktop</text><text x="321" y="190" text-anchor="middle" class="tm ts">つなぐアプリ</text></g>
<g data-s="4" data-at="4:translate(410px,-62px)"><rect x="92" y="102" width="34" height="42" rx="4" class="wf k"/><path d="M99 114h20M99 123h20M99 132h12" class="ln" style="stroke-width:2"/></g>
<g data-s="5"><rect x="468" y="176" width="104" height="66" rx="8" class="pf k"/><rect x="450" y="242" width="140" height="8" rx="4" class="inkf"/><text x="520" y="272" text-anchor="middle" class="ts tb">別のパソコン</text></g>
<g data-s="5" data-at="5:translate(0,128px)"><rect x="503" y="58" width="34" height="42" rx="4" class="wf k"/><path d="M510 70h20M510 79h20M510 88h12" class="ln" style="stroke-width:2"/></g>`},
R:{caps:[
"まずは、あなたのパソコンの中に、プロジェクト専用の「箱」を作ります。この箱を「リポジトリ」と呼びます。",
"File（ファイル）→ New repository（新しいリポジトリ）で、箱ができました。中には説明書きのファイル README（リードミー）が入っています。",
"上のボタン「Publish repository（リポジトリを公開する）」を押すと……",
"GitHub（倉庫）にも同じ箱ができます。「Keep this code private」にチェックを入れておけば、自分だけが見られる「非公開」の箱になります。"],
svg:MK+`<g data-s="1">${pc(20,50)}<text x="95" y="210" text-anchor="middle" class="tb">あなたのパソコン</text></g>
<g data-s="2"><rect x="44" y="66" width="102" height="70" rx="8" class="lf k"/><text x="95" y="88" text-anchor="middle" class="ts tb">my-first-repo</text><rect x="80" y="96" width="30" height="34" rx="3" class="wf k"/><text x="95" y="160" text-anchor="middle" class="ts tc">箱（リポジトリ）</text></g>
<g data-s="3" style="color:var(--c)"><path d="M200 110L400 110" class="lc draw" marker-end="url(#ar)" data-s="3"/><text x="300" y="92" text-anchor="middle" class="ts tc">Publish repository</text></g>
<g data-s="4">${cloud(520,90)}<rect x="478" y="70" width="84" height="54" rx="8" class="pf k"/><rect x="507" y="80" width="26" height="30" rx="3" class="wf k"/><text x="520" y="160" text-anchor="middle" class="tb">GitHub にも同じ箱</text><g transform="translate(560 40)"><rect x="0" y="12" width="26" height="20" rx="4" class="cf"/><path d="M6 12v-5a7 7 0 0 1 14 0v5" fill="none" stroke="var(--c)" stroke-width="3"/></g><text x="520" y="190" text-anchor="middle" class="ts tm">鍵マーク＝非公開</text></g>`},
B:{caps:[
"パソコンで README.md というファイルを開き、1行書き足して保存しました（緑の行）。",
"GitHub Desktop を見ると、左側の「Changes（変更）」に、変わったファイルが自動で出てきます。",
"左下の「Summary（要約）」欄に、何をしたかを短く書きます。例：「自己紹介を追加」。",
"青い「Commit to main」ボタンを押すと、その瞬間の状態が「セーブポイント」として記録されます。これが「コミット」です。",
"作業のたびにコミットすると、セーブポイントがどんどん増えます。いつでも前の状態を見返したり、戻したりできます。"],
svg:`<g data-s="1"><rect x="20" y="24" width="170" height="226" rx="8" class="wf k"/><text x="34" y="52" class="ts tb" style="fill:#1f2328">README.md</text><rect x="34" y="70" width="130" height="10" rx="3" class="gr"/><rect x="34" y="92" width="110" height="10" rx="3" class="gr"/><rect x="34" y="114" width="140" height="10" rx="3" class="gr"/><rect x="30" y="136" width="150" height="24" rx="4" style="fill:#c8f0d3"/><text x="38" y="154" class="ts" style="fill:#1a7f37">+ はじめまして</text></g>
<g data-s="2"><rect x="214" y="24" width="190" height="104" rx="8" class="pf k"/><text x="228" y="52" class="ts tb">Changes 1</text><rect x="228" y="70" width="18" height="18" rx="3" class="bf"/><path d="M232 79l4 4l7-8" fill="none" stroke="#fff" stroke-width="2.5"/><text x="254" y="85" class="ts">README.md</text></g>
<g data-s="3"><rect x="214" y="140" width="190" height="34" rx="6" class="wf k"/><text x="224" y="163" class="ts" style="fill:#1f2328">自己紹介を追加</text><rect x="214" y="184" width="190" height="40" rx="8" class="bf"/><text x="309" y="210" text-anchor="middle" class="ts tw tb">Commit to main</text></g>
<rect x="208" y="178" width="202" height="52" rx="12" fill="none" stroke="var(--c)" stroke-width="4" data-s="4" data-e="4"/>
<g data-s="4"><path d="M432 150H624" class="ln"/><circle cx="468" cy="150" r="15" class="gf"/><text x="468" y="190" text-anchor="middle" class="ts">自己紹介を追加</text><text x="528" y="100" text-anchor="middle" class="ts tm">記録の線（履歴）</text></g>
<g data-s="5"><circle cx="578" cy="150" r="15" class="cf"/><text x="578" y="226" text-anchor="middle" class="ts">写真を追加</text><path d="M578 170v36" class="dash"/></g>`},
C:{caps:[
"上の線は GitHub（倉庫）、下の線はあなたのパソコンの記録です。パソコンにだけ、まだ送っていない新しい記録（赤）があります。",
"「Push origin（プッシュ・オリジン）」を押すと、新しい記録が倉庫へ送られます。",
"送れました。これで倉庫とパソコンが同じになりました。",
"ある日、仲間が別のパソコンから倉庫へ新しい記録（青）を送りました。あなたのパソコンにはまだありません。",
"「Fetch origin（フェッチ＝見に行く）」を押すと、倉庫に新しい記録があることが分かり、ボタンが「Pull origin ↓1」に変わります。",
"「Pull origin（プル＝引っぱる）」を押すと、仲間の記録があなたのパソコンにも入ります。"],
svg:MK+`<g data-s="1"><text x="20" y="44" class="tb ts">GitHub（倉庫）</text><path d="M60 74H610" class="ln"/><circle cx="110" cy="74" r="13" class="gf"/><circle cx="200" cy="74" r="13" class="gf"/>
<text x="20" y="186" class="tb ts">あなたのパソコン</text><path d="M60 214H610" class="ln"/><circle cx="110" cy="214" r="13" class="gf"/><circle cx="200" cy="214" r="13" class="gf"/><circle cx="300" cy="214" r="13" class="cf"/><text x="300" y="256" text-anchor="middle" class="ts tc">まだ送っていない</text></g>
<g data-s="2" style="color:var(--c)"><path d="M300 196V100" class="lc draw" data-s="2" marker-end="url(#ar)"/><text x="316" y="150" class="ts tc">Push origin</text></g>
<g data-s="2" data-at="3:translate(0,-140px)"><circle cx="300" cy="214" r="13" class="cf"/></g>
<g data-s="4"><circle cx="400" cy="74" r="13" class="bf"/><text x="400" y="44" text-anchor="middle" class="ts">仲間の記録</text></g>
<g data-s="5" data-e="5"><rect x="440" y="160" width="150" height="34" rx="17" class="bf"/><text x="515" y="183" text-anchor="middle" class="ts tw tb">Pull origin ↓1</text></g>
<g data-s="6" style="color:#2f6fd6"><path d="M420 92V194" fill="none" stroke="#2f6fd6" stroke-width="6" class="draw" data-s="6" marker-end="url(#ar)"/><text x="436" y="150" class="ts" style="fill:#2f6fd6;font-weight:700">Pull origin</text></g>
<g data-s="6" data-at="6:translate(0,140px)"><circle cx="400" cy="74" r="13" class="bf"/></g>`},
D:{caps:[
"緑の太い線が「main（メイン）」＝本流です。いつも「ちゃんと動く完成品」を置いておく場所です。丸はコミット（セーブポイント）です。",
"新しいことを試すときは、本流から「枝分かれ」を作ります。これがブランチです。名前は add-profile のように英語で付けます。",
"枝の上でいくらコミットしても、main には何も影響しません。もし失敗しても、本流は安全なままです。",
"うまくいったら、枝を本流に合流させます。",
"これが「マージ（合体）」です。枝で作った変更が main に入りました。"],
svg:`<g data-s="1"><path d="M30 190H610" class="lg"/><circle cx="80" cy="190" r="15" class="gf"/><circle cx="170" cy="190" r="15" class="gf"/><text x="30" y="240" class="tb">main（本流）</text></g>
<path d="M170 190C215 190 220 100 270 100H470" class="lc draw" data-s="2"/>
<text x="270" y="74" class="tb tc" data-s="2">add-profile（作業用の枝）</text>
<g data-s="3"><circle cx="320" cy="100" r="15" class="cf"/><circle cx="420" cy="100" r="15" class="cf"/><text x="300" y="240" class="ts tm">← main はそのまま安全</text></g>
<path d="M470 100C520 100 520 190 560 190" class="lc draw" data-s="4"/>
<g data-s="5"><circle cx="560" cy="190" r="22" fill="none" stroke="var(--c)" stroke-width="4"/><circle cx="560" cy="190" r="15" class="gf"/><text x="560" y="150" text-anchor="middle" class="tb">マージ</text></g>`},
E:{caps:[
"ブランチ add-profile で作業し、コミットとプッシュが済みました。",
"「プルリクエスト」は、「この変更を本流（main）に入れてもいいですか？」というお願いの手紙です。",
"仲間（ひとりで使うときはあなた自身）が中身を確認して、OKを出します。",
"OKなら、緑の「Merge pull request」ボタンを押し、続けて「Confirm merge」を押します。",
"変更が main に合流しました。これで完成です。"],
svg:MK+`<g data-s="1"><rect x="16" y="90" width="150" height="84" rx="12" class="c2f k"/><text x="91" y="124" text-anchor="middle" class="tb tc">add-profile</text><text x="91" y="152" text-anchor="middle" class="ts">コミット済み</text></g>
<g data-s="2" style="color:var(--ink)"><path d="M170 132H222" class="ln" marker-end="url(#ar)"/><rect x="230" y="40" width="210" height="190" rx="12" class="pf k"/><text x="246" y="70" class="tb ts">Pull request</text><text x="246" y="100" class="ts">プロフィールを追加</text><text x="246" y="126" class="ts tm">確認お願いします</text></g>
<g data-s="3"><circle cx="520" cy="56" r="20" class="lf k"/><path d="M490 110a30 26 0 0 1 60 0z" class="lf k"/><rect x="560" y="20" width="70" height="34" rx="12" class="gf"/><text x="595" y="43" text-anchor="middle" class="ts tw tb">OK!</text><path d="M250 150l8 8l16-18" fill="none" stroke="var(--g)" stroke-width="4"/><text x="282" y="160" class="ts" style="fill:var(--g)">確認しました</text></g>
<g data-s="4"><rect x="246" y="178" width="180" height="36" rx="8" style="fill:#1f883d"/><text x="336" y="202" text-anchor="middle" class="ts tw tb">Merge pull request</text></g>
<g data-s="5" style="color:var(--g)"><path d="M442 196H468" class="lg" marker-end="url(#ar)" style="stroke-width:4"/><rect x="476" y="150" width="150" height="90" rx="12" class="gf"/><text x="551" y="186" text-anchor="middle" class="tw tb">main</text><text x="551" y="214" text-anchor="middle" class="tw ts">変更が入った</text></g>`}
};
