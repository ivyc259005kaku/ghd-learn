# GitHub Desktop やさしい教室

GitHub Desktop と GitHub の使い方を、アニメーション・画面見本・並べる練習・クイズで学ぶ学習アプリです。
サーバーもインストールも不要で、`index.html` をダブルクリックすればブラウザで動きます。

## フォルダ構成

```
index.html                 … ページの骨組み（ヘッダー・メニュー）と、CSS / JS の読み込み
css/
  base.css                 … 色（テーマ変数）・文字・ヘッダーとメニュー・トップ・目次カード
  player.css               … 説明アニメーション
  stepper.css              … 「手順を1つずつ」
  mock.css                 … GitHub Desktop・ブラウザなどの画面見本（.hl ＝ 赤く光る場所）
  practice.css             … 並べる練習（ドラッグ＆ドロップ）
  quiz.css                 … クイズ
  home.css                 … 目次（ホーム）。章ごとの色のカード、進み具合、スクロールなしの1画面
  magnifier.css            … 見本の拡大鏡と「拡大して見る」
  chapter.css              … 章ページの1画面表示（下の「戻る」「次へ」、画面に入る大きさへの調整）
js/
  util.js                  … 共通の小道具（shuffle、英語ボタン名 E()、キー表示 K()）
  state.js                 … 学習の記録（localStorage）
  data/                    … ★ 文章や問題はここだけ直せばOK
    scenes.js              … アニメーションの絵と字幕
    chapters.js            … 各章（説明・手順・ポイント・クイズ）
    practice.js            … 並べる練習の問題
    words.js               … ことば辞典
  components/              … 画面の部品（ふだんは触らなくてよい）
    mock.js / player.js / stepper.js / dnd.js / quiz.js
    magnifier.js           … 見本（.mzoom）にマウスを乗せると拡大鏡、「拡大して見る」で画面いっぱい
  pages.js                 … 各ページの組み立て
  main.js                  … 起動・ページ切り替え・メニュー
```

## よくある編集

**クイズを足す**：`js/data/chapters.js` の該当章の `quiz` に1つ追加します。`o` は **1つ目を正解** にしてください（表示時に自動でシャッフルされます）。

```js
{q:'問題文', o:['正解','まちがい1','まちがい2','まちがい3'], x:'解説'}
```

**手順を足す**：同じ章の `steps` に `{h:'見出し', b:'本文', ui:{…}}` を追加します。`ui` の書き方は既存の手順をまねるのが早道です。`hl` に書いた場所が赤く光ります。

| ui の t | 見本 | 光らせられる場所（hl） |
|---|---|---|
| `win` | GitHub Desktop 本体 | `repo` `branch` `act` `tabC` `tabH` `files` `sum` `desc` `commit` `newbr` `bmain` ／ メニューは `menu:{name,items,hl:番号}` |
| `dlg` | ダイアログ | 各行の `id`、決定ボタンは `ok` |
| `web` | ブラウザ | 本文の HTML に `class="hl"` を書く。URL 欄は `hlUrl:1` |
| （なし）`h` | 自由な HTML | 好きな所に `class="hl"` |

**並べる練習を足す**：`js/data/practice.js` に追加し、章の `dnd:'キー'` で表示します。`chips` は `[文, 正しい枠の番号]`、番号 `-1` はまちがいの選択肢です。
`scene` を書くと、画面見本の上に①②…のドロップ先が出ます。`win`/`dlg` では `dz:{部品id:番号}`、自由な HTML では `class="gb${Z(番号)}"` のように書きます（番号は 0 から。0 が ①）。

**章ページのしくみ**：章は「アニメ（開くと自動で流れる） → この章について → 手順1, 2… → ポイント → 並べる練習 → クイズ」を1画面ずつ見せます（`js/pages.js` の `chapter()`）。並びは章のデータから自動で作られ、下の「次へ」かキーボードの → で進みます。URL は `#ch2-5`（第2章の5画面目）のようになります。

**章を足す**：`js/data/chapters.js` の `CH` に1つ追加すると（`col` に章の色、目次のアイコンは `js/pages.js` の `ICON` に追加）、目次とページ移動に自動で反映されます。

**色を変える**：`css/base.css` の先頭にある `:root{ --g: … }` などの変数を変えます（左が明るいテーマ、右が暗いテーマ）。

## 注意

- JS は `<script src>` で **順番どおり** に読み込んでいます（util → state → data → components → pages → main）。順番を入れかえると動きません。
- ES モジュール（`import`）を使っていないのは、ファイルをダブルクリックで開いたとき（file://）にも動かすためです。
- フォント（Zen Maru Gothic）だけはインターネットから読み込みます。オフラインでもパソコンの書体で動きます。
