# MakeLeaps Untruncate

A Chrome extension that shows the full project names that MakeLeaps truncates.

## Features

- In the table views of MakeLeaps, such as the quote list and the invoice list, values in the project name column are displayed in a puzzling way: "the first 10 half-width characters (5 full-width)" + "… (ellipsis)" + "the last 12 half-width characters (6 full-width)".
- So can't you see the full project name in the list at all? The answer is that it only appears in a custom tooltip when you hover over the project name.
- I can't sympathize with this kind of truncation at all. Since the tooltip shows only one name at a time, you can't compare multiple similar project names side by side, and you can't even select the text in the tooltip.
- Finding it extremely inconvenient, I made a Chrome extension that rewrites the project name column to show the full names in the first place.

## Installation

### Chrome Web Store

(There are no plans to publish it on the Chrome Web Store.)

### Developer mode (manual installation)

1. Download or clone this repository
2. Open `chrome://extensions` in Chrome
3. Turn on **Developer mode** in the upper right corner
4. Click **Load unpacked** and select the repository folder

## Usage

Just install the extension and it works. There is no popup or options page.

## Bookmarklet version

If you can't install Chrome extensions in your environment, you can use the bookmarklet version each time instead.

```
javascript:(()=>{const S='td[ng-bind="document.project_name"]',E=['mouseenter','mouseover','mousemove'],b=e=>e.stopImmediatePropagation(),f=()=>document.querySelectorAll(S).forEach(d=>{let n;try{n=angular.element(d).scope().document.project_name}catch(e){}if(n&&d.textContent!==n){d.textContent=n;d.classList.remove('truncated')}if(n&&!d.__noTip){E.forEach(v=>d.addEventListener(v,b,true));d.removeAttribute('title');d.removeAttribute('data-original-title');d.__noTip=true}});f();if(!window.__mlFN){let t;window.__mlFN=new MutationObserver(()=>{clearTimeout(t);t=setTimeout(f,100)});window.__mlFN.observe(document.body,{childList:true,subtree:true,characterData:true})}})();
```

## Changelog

### [1.0.1] - 2026-12-06

#### Added

- The custom tooltip is now also suppressed on rows whose project names have been untruncated

See [CHANGELOG.md](CHANGELOG.md) for the full history.

---

# MakeLeaps 案件名フル表示

MakeLeapsで省略表示されてしまう案件名をフル表示するChrome拡張機能です。

## 機能

- MakeLeapsでは見積書一覧や請求書一覧のテーブル表示において、案件名列の値の表示のされ方が、「先頭から全角5文字（半角10文字）」＋「…（三点リーダー）」＋「末尾から全角6文字（半角12文字）」という、意味不明な表示のされ方をします。
- ではフルの案件名は一覧では見られないのかというと、案件名をhoverによりカスタムツールチップでフルの案件名が表示されるというふるまいです。
- この省略のされ方には全く共感できないし、ツールチップでのフル表示だと1つずつしか表示できないため複数の類似案件名を見比べることもできないし、ツールチップそのものを選択することもできません。
- 不便極まりないため、案件名列の値をそもそもフル表示に書き換えるChrome拡張機能を作りました。

## インストール

### Chrome ウェブストア

（ストアでの公開予定はありません）

### デベロッパーモード（手動インストール）

1. このリポジトリをダウンロードまたはクローン
2. Chromeで `chrome://extensions` を開く
3. 右上の **デベロッパーモード** を有効にする
4. **パッケージ化されていない拡張機能を読み込む** をクリックし、リポジトリのフォルダを選択

## 使い方

本拡張機能はインストールするだけで動作します。ポップアップ画面やオプション画面はありません。

## ブックマークレット版

Chrome拡張機能をインストールできない環境では、ブックマークレット版で都度対処もできます。

```
javascript:(()=>{const S='td[ng-bind="document.project_name"]',E=['mouseenter','mouseover','mousemove'],b=e=>e.stopImmediatePropagation(),f=()=>document.querySelectorAll(S).forEach(d=>{let n;try{n=angular.element(d).scope().document.project_name}catch(e){}if(n&&d.textContent!==n){d.textContent=n;d.classList.remove('truncated')}if(n&&!d.__noTip){E.forEach(v=>d.addEventListener(v,b,true));d.removeAttribute('title');d.removeAttribute('data-original-title');d.__noTip=true}});f();if(!window.__mlFN){let t;window.__mlFN=new MutationObserver(()=>{clearTimeout(t);t=setTimeout(f,100)});window.__mlFN.observe(document.body,{childList:true,subtree:true,characterData:true})}})();
```

## 更新履歴

### [1.0.1] - 2026-12-06

#### 追加

- 省略を解除する行のカスタムツールチップの表示も抑制するようにした

全履歴は [CHANGELOG.md](CHANGELOG.md) を参照。
