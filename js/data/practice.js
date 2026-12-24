/* ==========================================================
   practice.js — 操作の練習の中身（データ）
   chips は [文, 正しい枠の番号]。番号 -1 はまちがいの選択肢（画面見本つきの練習では使わない）。
   scene（画面見本）がある練習は、1問ずつ「この操作は画面のどこ？」と聞く形式になる（spot.js）。
   labels を書くと「英語と意味を合わせる」形式になる（labels には HTML も書ける）。
   scene を書くと、本物そっくりの画面見本の上にドロップ先 ①②… が出る。
   scene は「関数」で書く（mock.js の win/dlg/web を使うため、表示するときに呼ばれる）。
   ドロップ先の付け方：win/dlg では dz:{部品id:番号}、自由な HTML では class="…${Z(番号)}"
   ========================================================== */
const DND={
setup:{t:'はじめての準備の順番',d:'GitHub を使い始めるまでの操作を、順番に聞きます。',slots:5,chips:[['github.com で「Sign up」して登録する',0],['メールに届いた確認コードを入力する',1],['desktop.github.com から GitHub Desktop を入れる',2],['「Sign in to GitHub.com」→ ブラウザで「Authorize desktop」',3],['「Configure Git」で名前とメールを確認し「Finish」',4],['いきなり「Push origin」を押す',-1]],
scene:()=>`<div class="scn g2">
  ${web('https://github.com','<h4>GitHub</h4><span class="gb2">Sign in</span> <span class="gb2'+Z(0)+'">Sign up</span>')}
  ${web('github.com/account_verifications','<h4>Confirm your email address</h4><div class="inp v'+Z(1)+'" style="letter-spacing:.3em">12345678</div>')}
  ${web('https://desktop.github.com','<h4>GitHub Desktop</h4><span class="gb'+Z(2)+'" style="background:#6e40c9">Download for Windows</span>')}
  ${dlg({title:'Welcome to GitHub Desktop',rows:[{info:'GitHub Desktop is a seamless way to contribute to projects on GitHub.'}],cancel:false,btn:'Sign in to GitHub.com',dz:{ok:3}})}
  <div class="full">${dlg({title:'Configure Git',rows:[{l:'Name',v:'Yamada Hanako'},{l:'Email',v:'yamada@example.com'}],cancel:false,btn:'Finish',dz:{ok:4}})}</div></div>`,x:'登録 → 確認コード → アプリを入れる → サインイン（許可）→ 名前とメールの確認、の順です。'},
repo:{t:'リポジトリを作る順番',d:'パソコンに箱（リポジトリ）を作って、GitHub にも公開するまでの操作を、順番に聞きます。',slots:5,chips:[['「File」メニューの「New repository…」を選ぶ',0],['「Name」欄に、箱の名前を入れる',1],['「Initialize this repository with a README」にチェックを入れる',2],['「Create repository」を押す',3],['画面上の右側の「Publish repository」を押す',4],['「Clone repository…」を選ぶ',-1]],
scene:()=>`<div class="scn">
  ${win({menu:{name:'File',items:['New repository…　Ctrl+N','Add local repository…','Clone repository…','-','Options…'],dz:{0:0}},repo:'（まだ箱がありません）'})}
  ${dlg({title:'Create a new repository',rows:[{l:'Name',v:'my-first-repo',id:'name'},{l:'Description',v:'はじめての練習'},{l:'Local path',v:'C:\\Users\\yamada\\Documents\\GitHub',btn:'Choose…'},{chk:'Initialize this repository with a README',on:1,id:'readme'},{l:'Git ignore',v:'None'},{l:'License',v:'None'}],btn:'Create repository',dz:{name:1,readme:2,ok:3}})}
  ${win({act:'Publish repository',sub:'Publish this repository to GitHub',dz:{act:4}})}</div>`,x:'File → New repository → 名前 → README にチェック → Create repository → Publish repository。最後の Publish で、GitHub にも同じ箱ができます。'},
commit:{t:'変更を記録して送る順番',d:'ファイルを書き変えてから GitHub に届くまでの操作を、順番に聞きます。',slots:5,chips:[['メモ帳で「README.md」に1行書き足す（書いたら Ctrl+S で保存）',0],['「Changes」タブで、変わったファイルを確かめる',1],['「Summary」欄に、何をしたかを書く',2],['「Commit to main」を押す',3],['「Push origin」を押して GitHub へ送る',4],['「Discard changes」を押す',-1]],
scene:()=>`<div class="scn">
  <div class="ed"><div class="wbar"><span class="url">README.md - メモ帳</span></div><div class="wb"># my-first-repo<br>はじめての練習<br><span class="nl${Z(0)}">はじめまして。山田です。</span></div></div>
  ${win({ch:['README.md'],diff:[' # my-first-repo',' はじめての練習','+はじめまして。山田です。'],act:'Push origin ↑1',sub:'Last fetched just now',dz:{files:1,sum:2,commit:3,act:4}})}</div>`,x:'保存 → 確認 → Summary → Commit → Push。Discard changes は変更を捨てるボタンなので、ここでは使いません。'},
sync:{t:'受け取ってから送る順番',d:'仲間が GitHub に送った記録を受け取り、そのあと自分の記録を送るまでの操作を、順番に聞きます。',slots:4,chips:[['作業を始める前に「Fetch origin」を押す',0],['ボタンが「Pull origin ↓1」に変わったら押す',1],['「History」タブで、取りこんだ記録を確かめる',2],['自分のコミットができたら「Push origin ↑1」を押す',3],['「Discard changes」を押す',-1]],
scene:()=>`<div class="scn g2">
  ${win({act:'Fetch origin',sub:'Last fetched 2 days ago',dz:{act:0}})}
  ${win({act:'Pull origin ↓1',sub:'Last fetched just now',dz:{act:1}})}
  <div class="full">${win({tab:'history',hist:['自己紹介を追加','READMEを更新（仲間）','Initial commit'],diff:['+はじめまして。山田です。'],act:'Push origin ↑1',sub:'Last fetched just now',dz:{tabH:2,act:3}})}</div></div>`,x:'Fetch（見に行く）→ Pull（取りこむ）→ History で確かめる → Push（送る）。先に受け取ってから送ると、ぶつかり（コンフリクト）を防ぎやすくなります。'},
branch:{t:'ブランチを作る順番',d:'新しいブランチ add-profile を作って GitHub にも載せるまでの操作を、順番に聞きます。',slots:5,chips:[['画面上のまん中「Current branch」をクリック',0],['「New branch」ボタンを押す',1],['「Name」に add-profile と入力する',2],['「Create branch」を押す',3],['「Publish branch」を押して GitHub にも載せる',4],['「Repository」メニューの「Remove…」を選ぶ',-1],['「Discard all changes」を押す',-1]],
scene:()=>`<div class="scn">
  ${win({brMenu:1,act:'Publish branch',sub:'Publish this branch to GitHub',dz:{branch:0,newbr:1,act:4}})}
  ${dlg({title:'Create a branch',rows:[{l:'Name',v:'add-profile',id:'name'},{info:'Your new branch will be based on your currently checked out branch (main).'}],btn:'Create branch',dz:{name:2,ok:3}})}</div>`,x:'Current branch → New branch → 名前 → Create branch → Publish branch。Remove は箱をアプリから外す操作、Discard は変更を捨てる操作です。'},
pr:{t:'プルリクエストからマージまでの順番',d:'枝の変更を main に合流させるまでの操作を、順番に聞きます。',slots:5,chips:[['ブランチでコミットし「Push origin」する',0],['GitHub Desktop で「Create Pull Request」を押す',1],['ブラウザでタイトルと説明を書き「Create pull request」',2],['「Merge pull request」→「Confirm merge」',3],['Desktop で main に切り替えて「Pull origin」',4],['main ブランチを削除する',-1]],
scene:()=>`<div class="scn g2">
  <div class="full">${win({br:'add-profile',act:'Push origin ↑1',sub:'Last fetched just now',dz:{act:0,branch:4},right:'<div class="empty">No local changes</div><div class="sug">Create a Pull Request from your current branch<br><span class="b'+Z(1)+'">Create Pull Request</span></div>'})}</div>
  ${web('github.com/…/compare/main...add-profile','<h4>Open a pull request</h4><div class="inp v">プロフィールに趣味を追加</div><span class="gb'+Z(2)+'">Create pull request</span>')}
  ${web('github.com/…/pull/1','<h4>プロフィールに趣味を追加 #1</h4><p style="margin:0 0 8px">✓ No conflicts with base branch</p><span class="gb'+Z(3)+'">Merge pull request</span>')}</div>`,x:'Push → Create Pull Request → 書いて作成 → マージ → パソコンの main を Pull。main は消してはいけません。'},
match:{t:'英語のボタンと意味を合わせよう',d:'本物と同じ見た目のボタンの横に、正しい日本語の意味をドロップしてください。',labels:['<span class="lk lk-blue">Commit to main</span>','<span class="lk lk-dark"><small>Last fetched just now</small>Push origin ↑1</span>','<span class="lk lk-dark"><small>Last fetched 2 days ago</small>Fetch origin</span>','<span class="lk lk-dark"><small>Last fetched just now</small>Pull origin ↓1</span>','<span class="lk lk-grey">New branch</span>','<span class="lk lk-menu">Discard changes…</span>'],chips:[['main に記録する（セーブ）',0],['GitHub へ送る',1],['新しい記録がないか見に行く',2],['GitHub から取り込む',3],['新しい枝を作る',4],['変更を捨てる（ごみ箱へ）',5]],x:'Commit＝記録、Push＝送る、Fetch＝見に行く、Pull＝取り込む、Branch＝枝、Discard＝捨てる。'}
};
