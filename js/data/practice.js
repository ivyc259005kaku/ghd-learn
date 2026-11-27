/* ==========================================================
   practice.js — 並べる練習の中身（データ）
   chips は [文, 正しい枠の番号]。番号 -1 はまちがいの選択肢。
   labels を書くと「英語と意味を合わせる」形式になる
   ========================================================== */
const DND={
setup:{t:'はじめての準備の順番',d:'GitHub を使い始めるまでの手順を、正しい順に並べましょう。1つだけ、まちがいの選択肢がまざっています。',slots:5,chips:[['github.com で「Sign up」して登録する',0],['メールに届いた確認コードを入力する',1],['desktop.github.com から GitHub Desktop を入れる',2],['「Sign in to GitHub.com」→ ブラウザで「Authorize desktop」',3],['「Configure Git」で名前とメールを確認し「Finish」',4],['いきなり「Push origin」を押す',-1]],x:'登録 → 確認コード → アプリを入れる → サインイン（許可）→ 名前とメールの確認、の順です。'},
commit:{t:'変更を記録して送る順番',d:'ファイルを書き変えてから、GitHub に届くまでの手順を並べましょう。',slots:5,chips:[['ファイルを書き変えて、保存する（Ctrl+S）',0],['「Changes」タブで、変わったファイルを確かめる',1],['「Summary」欄に、何をしたかを書く',2],['「Commit to main」を押す',3],['「Push origin」を押して GitHub へ送る',4],['「Discard changes」を押す',-1]],x:'保存 → 確認 → Summary → Commit → Push。Discard changes は変更を捨てるボタンなので、ここでは使いません。'},
branch:{t:'ブランチを作る順番',d:'新しいブランチ add-profile を作って GitHub にも載せる手順です。選択肢を枠にドロップしてください。',slots:5,chips:[['画面上のまん中「Current branch」をクリック',0],['「New branch」ボタンを押す',1],['「Name」に add-profile と入力する',2],['「Create branch」を押す',3],['「Publish branch」を押して GitHub にも載せる',4],['「Repository」メニューの「Remove…」を選ぶ',-1],['「Discard all changes」を押す',-1]],x:'Current branch → New branch → 名前 → Create branch → Publish branch。Remove は箱をアプリから外す操作、Discard は変更を捨てる操作です。'},
pr:{t:'プルリクエストからマージまでの順番',d:'枝の変更を main に合流させる手順を並べましょう。',slots:5,chips:[['ブランチでコミットし「Push origin」する',0],['GitHub Desktop で「Create Pull Request」を押す',1],['ブラウザでタイトルと説明を書き「Create pull request」',2],['「Merge pull request」→「Confirm merge」',3],['Desktop で main に切り替えて「Pull origin」',4],['main ブランチを削除する',-1]],x:'Push → Create Pull Request → 書いて作成 → マージ → パソコンの main を Pull。main は消してはいけません。'},
match:{t:'英語のボタンと意味を合わせよう',d:'左の英語のボタン名の枠に、正しい日本語の意味をドロップしてください。',labels:['Commit to main','Push origin','Fetch origin','Pull origin','New branch','Discard changes'],chips:[['main に記録する（セーブ）',0],['GitHub へ送る',1],['新しい記録がないか見に行く',2],['GitHub から取り込む',3],['新しい枝を作る',4],['変更を捨てる（ごみ箱へ）',5]],x:'Commit＝記録、Push＝送る、Fetch＝見に行く、Pull＝取り込む、Branch＝枝、Discard＝捨てる。'}
};
