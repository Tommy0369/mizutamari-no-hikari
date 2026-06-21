# Cursor 引き継ぎメモ: みずたまりの ひかり

この文書は、Cursor にそのまま読ませて作業を継続するための引き継ぎ資料です。

## Cursor に最初に貼るプロンプト

```text
このプロジェクトは「みずたまりの ひかり」というオンライン絵本です。

まず /Users/tomitakatsuhiro/mizutamari-no-hikari を開き、CURSOR_HANDOFF.md、README.md、PUBLISH_CHECKLIST.md、package.json、lib/bookPages.ts、components/PictureBook.tsx、components/BookPage.tsx、portable/index.html、docs/index.html を読んで全体像を把握してください。

目的:
この本を多くの人が確認できる状態で公開・改善し続けること。すでにGitHub Pagesで公開済みです。

公開URL:
https://tommy0369.github.io/mizutamari-no-hikari/

GitHubリポジトリ:
https://github.com/Tommy0369/mizutamari-no-hikari

現状:
- Next.js + TypeScript + TailwindCSS + Framer Motion の本体実装があります。
- GitHub Pages用に、ビルド不要で動く docs/ 版があります。
- サーバーなしで確認できる portable/ 版があります。
- 表示画像は story-01.jpg から story-16.jpg までの16枚です。
- 元PNGは source-assets/original-png/ に退避されていますが .gitignore でGit管理対象外です。
- 公開用ZIPとポータブルZIPは生成できますが .gitignore でGit管理対象外です。

重要:
- node_modules、.next、out、mizutamari-no-hikari-static.zip、mizutamari-no-hikari-portable.zip、source-assets/original-png はコミットしないでください。
- GitHub Pagesは main ブランチの /docs から公開されています。
- Next.js版を修正した場合、必要に応じて docs/index.html と portable/index.html にも同等の変更を反映してください。GitHub Pagesで実際に見られるのは docs/index.html です。
- 作品本文は lib/bookPages.ts と portable/index.html と docs/index.html のHTML内に重複して存在します。本文変更時は同期が必要です。

まずやるべき検証:
1. npm run package:static
2. npm run package:portable
3. unzip -t mizutamari-no-hikari-static.zip
4. unzip -t mizutamari-no-hikari-portable.zip
5. docs/book に story-01.jpg から story-16.jpg が16枚あることを確認

公開後確認:
- GitHub Pages URLを開く
- 表紙が表示される
- クリック/タップで読み始められる
- 左右矢印とスワイプでページ移動できる
- 16場面すべて読める
- 最終ページで止まり、自動終了しない
- スマホで横スクロールが出ない

この引き継ぎを読んだら、まず現在のgit statusと公開URLの状態を確認し、必要があれば改善提案ではなく実装・検証まで進めてください。
```

## プロジェクト概要

- 作品名: `みずたまりの ひかり`
- 内容: みつばちが水たまりの光に惹かれていく、静かなオンライン絵本
- 目的: 多くの人がURLまたはファイルで確認できる状態にする
- ローカルパス: `/Users/tomitakatsuhiro/mizutamari-no-hikari`
- GitHubリポジトリ: <https://github.com/Tommy0369/mizutamari-no-hikari>
- 公開URL: <https://tommy0369.github.io/mizutamari-no-hikari/>

## 現在の公開状態

GitHub Pages を有効化済みです。

- リポジトリ: public
- デフォルトブランチ: `main`
- GitHub Pages source: `main` branch の `/docs`
- GitHub Pages URL: <https://tommy0369.github.io/mizutamari-no-hikari/>
- 最後に確認したPages API状態: `status: built`

注意: Codex実行環境では `tommy0369.github.io` のDNS解決が不安定で、`curl` による直接アクセス確認は失敗することがありました。ただし GitHub API では Pages が built 状態であることを確認済みです。

## 主要ファイル

### Next.js本体

- `app/page.tsx`: トップページ。`PictureBook` を表示
- `app/layout.tsx`: metadata、OG/Twitterカード、PWA関連設定
- `app/globals.css`: グローバルCSS
- `components/PictureBook.tsx`: メインビューア。表紙、ページ移動、スワイプ、キーボード、音切替
- `components/BookPage.tsx`: ページ表示コンポーネント。画像、折り目、本文ボックス
- `lib/bookPages.ts`: 16場面の画像パス、alt、本文
- `lib/useImagePreloader.ts`: 現在ページと次ページの画像先読み

### 公開・配布用

- `docs/index.html`: GitHub Pagesで実際に公開されるビルド不要の単体版
- `docs/book/story-01.jpg` 〜 `story-16.jpg`: GitHub Pages用画像
- `portable/index.html`: サーバーなしで直接開ける確認用単体版
- `portable/book/story-01.jpg` 〜 `story-16.jpg`: ポータブル版画像
- `public/book/story-01.jpg` 〜 `story-16.jpg`: Next.js本体で使う画像
- `public/manifest.webmanifest`: PWA用manifest
- `public/robots.txt`: crawler許可
- `netlify.toml`: Netlify用設定
- `vercel.json`: Vercel用設定
- `PUBLISH_CHECKLIST.md`: 公開・確認手順
- `README.md`: 利用・公開手順

### 生成物

以下は生成可能ですが、`.gitignore` でGit管理外です。

- `.next/`
- `out/`
- `node_modules/`
- `mizutamari-no-hikari-static.zip`
- `mizutamari-no-hikari-portable.zip`
- `source-assets/original-png/`
- `source-assets/legacy-svg/`

## npm scripts

```bash
npm run dev
npm run build
npm run package:static
npm run package:portable
npm run preview:static
```

意味:

- `npm run dev`: Next.js開発サーバー
- `npm run build`: 静的エクスポート込みの本番ビルド。`out/` を生成
- `npm run package:static`: `out/` を生成し `mizutamari-no-hikari-static.zip` を作る
- `npm run package:portable`: `portable/` を `mizutamari-no-hikari-portable.zip` にする
- `npm run preview:static`: `out/` をPython HTTP serverで表示

## 検証済み内容

Codex側で実施済み:

```bash
npm run package:static
npm run package:portable
unzip -t mizutamari-no-hikari-static.zip
unzip -t mizutamari-no-hikari-portable.zip
find docs/book -maxdepth 1 -name 'story-*.jpg' | wc -l
find portable/book -maxdepth 1 -name 'story-*.jpg' | wc -l
```

結果:

- `npm run package:static`: 成功
- `npm run package:portable`: 成功
- static ZIP: `unzip -t` 成功
- portable ZIP: `unzip -t` 成功
- `docs/book`: 16枚
- `portable/book`: 16枚
- ZIPサイズ: それぞれ約16MB

## これまでの大きな作業履歴

1. Next.js / TypeScript / TailwindCSS / Framer Motion でオンライン絵本ビューアを作成
2. 参照ギャラリー風UIではなく、黒背景・中央見開き・最小UIの読書ビューアへ変更
3. `/Users/tomitakatsuhiro/Downloads/yui's story mitubachi/` の画像を確認
4. 16場面の本文へ差し替え
5. 大きすぎるPNGをJPEG化
6. 表示用JPEGを `story-01.jpg` 〜 `story-16.jpg` として整理
7. 元PNGを `source-assets/original-png/` に退避
8. `output: "export"` と `images.unoptimized` を設定し静的公開対応
9. Netlify/Vercel用設定を追加
10. `portable/` 版を作成
11. `docs/` 版を作成しGitHub Pages用に配置
12. GitHubリポジトリを作成
13. `main` にpush
14. GitHub Pagesを `main /docs` から有効化
15. GitHub APIでPages `status: built` を確認

## Git情報

- ローカルrepo: `/Users/tomitakatsuhiro/mizutamari-no-hikari`
- remote: `origin https://github.com/Tommy0369/mizutamari-no-hikari.git`
- 初回コミット: `46c6226 Publish Mizutamari no Hikari picture book`
- 最終確認時点では作業ツリーはクリーン

## GitHub Pages操作メモ

有効化に使ったAPI:

```bash
gh api --method POST repos/Tommy0369/mizutamari-no-hikari/pages --field source[branch]=main --field source[path]=/docs
```

状態確認:

```bash
gh api repos/Tommy0369/mizutamari-no-hikari/pages
gh repo view Tommy0369/mizutamari-no-hikari --json name,url,isPrivate,defaultBranchRef
```

確認済みレスポンス概要:

- `isPrivate: false`
- `defaultBranchRef.name: main`
- `pages.status: built`
- `pages.html_url: https://tommy0369.github.io/mizutamari-no-hikari/`
- `pages.source.branch: main`
- `pages.source.path: /docs`

## 注意点

### docs版が本番

GitHub Pagesで公開されているのは `docs/index.html` です。

Next.js本体を変更しても、それだけではGitHub Pages表示は変わりません。GitHub Pagesに反映するには、必要に応じて `docs/index.html` も更新してください。

### 本文データが複数箇所にある

現在、本文は以下にあります。

- `lib/bookPages.ts`
- `portable/index.html`
- `docs/index.html`

本文修正時は3箇所の同期が必要です。今後の改善として、単一JSONから3つを生成するスクリプトを作ると安全です。

### 画像も3箇所にある

画像は以下に重複しています。

- `public/book/`
- `portable/book/`
- `docs/book/`

理由:

- `public/book`: Next.js本体用
- `portable/book`: サーバーなし確認用
- `docs/book`: GitHub Pages公開用

今後の改善として、`public/book` から `portable/book` と `docs/book` へ同期するスクリプトを作るとよいです。

### コミットしないもの

`.gitignore` で除外済みです。

- `node_modules/`
- `.next/`
- `out/`
- ZIP成果物
- 元PNG
- `.env*`

## 今後やるとよい改善

1. `bookPages.ts` / `docs/index.html` / `portable/index.html` の本文同期を自動化
2. `public/book` → `docs/book` / `portable/book` の画像同期を自動化
3. GitHub Pages URLを実ブラウザで確認し、スマホ表示も確認
4. SNS/LINEでURL共有時のOG画像表示を確認
5. 最終ページの本文位置と読みやすさをスマホで微調整
6. READMEに作品説明と作者情報を追加
7. 可能ならGitHub Actionsで `npm run package:static` を自動検証

## Cursorで次にやるなら

最初に以下を実行してください。

```bash
cd /Users/tomitakatsuhiro/mizutamari-no-hikari
git status --short
npm run package:static
npm run package:portable
gh api repos/Tommy0369/mizutamari-no-hikari/pages
```

その後、公開URLをブラウザで確認してください。

```text
https://tommy0369.github.io/mizutamari-no-hikari/
```

表示に問題があれば、まず `docs/index.html` を修正してください。Next.js本体側にも同じ改善を反映する場合は `components/` と `lib/bookPages.ts` を修正してください。
