# MakeLeaps 案件名フル表示

MakeLeaps（https://app.makeleaps.com/ ）の書類一覧（請求書・見積書など）で、「案件名」列が前後だけ残して中略表示される問題を解消する Chrome 拡張（Manifest V3）。中略されたセルを案件名の全文に書き換える。

## ファイル構成

- `manifest.json` — 拡張の定義。`app.makeleaps.com/*` 全体（パス・クエリー問わず）に content script を注入する
- `src/content.js` — 書き換え処理の本体（パスを変えたら `manifest.json` の `content_scripts[].js` も合わせて直す）
- `src/bookmarklet.js` — ブックマークレット版（後述）。拡張からは読み込まない
- `_locales/{en,ja}/messages.json` — 拡張の名前（`appName`）と説明（`appDesc`）。英語名は「MakeLeaps Untruncate」、日本語名は「MakeLeaps 案件名フル表示」。`default_locale` は `en`
- `CLAUDE.md` — このファイル

ビルド工程・依存パッケージはない。素の JavaScript のみで書く。

## 仕組み

- MakeLeaps は AngularJS 製。案件名セルは `td[ng-bind="document.project_name"]` で、表示時に `ml-flex` ディレクティブが中略し `truncated` クラスを付ける
- 全文はセルの Angular スコープに残っている：`angular.element(td).scope().document.project_name`
- これを読んで `td.textContent` を全文に置き換え、`truncated` クラスを外す
- ページ送り・並べ替え・書類種別の切り替えで行が描き直されるため、`MutationObserver` で body を監視し、変化があれば 100ms のデバウンス後に再適用する
- 置き換え前に `textContent !== name` を確認し、自分の書き換えで無限ループしないようにしている
- 全文表示にしたセルでは hover ツールチップを抑制する。セル自身に capture フェーズで `mouseenter` / `mouseover` / `mousemove` のリスナーを付けて `stopImmediatePropagation()` し、`ml-flex` 側のツールチップ処理に届かないようにしている（処理済みのセルには `td.__noTip` フラグを付ける）
  - サイト全体の `.tooltip` を CSS で隠す方法は、ほかの箇所のツールチップまで消えるので使わない
  - 副作用として、このセル上の hover イベントは行（`tr`）にも伝わらない。行の hover に JS で反応する機能が効かなくなっていたら、ここを見直す

### `"world": "MAIN"` について

`window.angular` はページ側のグローバルなので、content script は MAIN world で実行する必要がある（ISOLATED world では `angular` が見えない）。この設定は外さないこと。

### ツールチップは使わない

hover 時に出る自前ツールチップは、hover するまで DOM に内容がない（`title` / `data-original-title` は空）。全文の取得元にはしない。

## 既知のリスク

- MakeLeaps が本番で Angular のデバッグ情報を無効化すると（`$compileProvider.debugInfoEnabled(false)`）、`.scope()` が `undefined` になって動かなくなる。その場合は代替の取得方法（hover イベントを合成してツールチップから読む、Angular の API レスポンスを読む等）を検討する
- セレクタ `td[ng-bind="document.project_name"]` は MakeLeaps 側のテンプレート変更で変わりうる。動かなくなったらまず DOM を確認する

## 動作確認

1. `chrome://extensions` でデベロッパーモードをオンにし、「パッケージ化されていない拡張機能を読み込む」でこのフォルダを選ぶ
2. 書類一覧（請求書・見積書の両方）を開き、案件名に「…」が残っていないことを確認する
3. ページ送り・並べ替え・書類種別の切り替え後も全文表示が保たれることを確認する
4. コードを変えたら拡張一覧で再読み込みしてからページをリロードする

コンソールでの簡易チェック：

```js
[...document.querySelectorAll('td[ng-bind="document.project_name"]')]
  .filter(td => /…|\.\.\./.test(td.textContent)).length  // 0 なら OK
```

## ブックマークレット版

同じ処理を1行にしたブックマークレット版を `src/bookmarklet.js` に置いている（リロードのたびにクリックが必要）。README.md からはこのファイルへリンクし、コード自体は載せない。ファイル全体をそのままブックマークの URL 欄へ貼る前提なので、`javascript:` で始まる1行だけにしておき、コメントや改行を足さないこと。`src/content.js` のロジックを変えたら、`src/bookmarklet.js` も合わせて更新すること。二重に実行しても監視が重複しないよう、window.__mlFN で MutationObserver を1つに保っている。

## 方針

- 対象は案件名列のみ。ほかの列にも手を入れるときは、セレクタを個別に追加する
- 外部への通信、ストレージ、権限（`permissions`）は追加しない
- MakeLeaps 上のデータは閲覧・表示の書き換えだけにとどめ、フォーム送信やデータ変更は行わない
