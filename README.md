# みずたまりの ひかり

オンラインで読める絵本ビューアです。

## 確認方法

```bash
npm install
npm run build
```

`npm run build` が成功すると、静的公開用の `out/` フォルダが生成されます。

配布用ZIPまで作る場合:

```bash
npm run package:static
```

サーバーなしで確認できるポータブル版を作る場合:

```bash
npm run package:portable
```

公開URLが決まっている場合は、SNS/LINE共有画像のURLを正しくするために次のようにビルドします。

```bash
NEXT_PUBLIC_SITE_URL="https://your-public-url.example" npm run package:static
```

## 共有・公開

一番簡単な共有方法は、`out/` フォルダを静的ホスティングにアップロードすることです。

- Netlify: `out/` フォルダをドラッグ&ドロップ
- Vercel: このプロジェクトをインポートして Build Command を `npm run build` にする
- GitHub Pages / S3 / Cloudflare Pages: `out/` の中身を公開ディレクトリとして配置

このフォルダには配布用ZIPも作成できます。

```bash
npm run build
ditto -c -k --norsrc --keepParent out mizutamari-no-hikari-static.zip
```

生成された `mizutamari-no-hikari-static.zip` を展開し、`out/` の中身をホスティングサービスにアップロードしてください。

公開前の確認項目は [PUBLISH_CHECKLIST.md](./PUBLISH_CHECKLIST.md) にまとめています。

## サーバーなしで確認する

`mizutamari-no-hikari-portable.zip` は、展開して `portable/index.html` をブラウザで開くだけで読める確認用パッケージです。

公開URLを発行する前に、関係者へ作品確認だけ依頼したい場合はこちらを使えます。

## GitHub Pagesで公開する

このプロジェクトには `docs/` フォルダも入っています。

GitHubの Settings → Pages で、公開元を `main` ブランチの `/docs` に設定すると、ビルドなしで公開できます。

## NetlifyでURLを作る最短手順

1. <https://app.netlify.com/drop> を開く
2. `mizutamari-no-hikari-static.zip` を展開する
3. 展開された `out/` フォルダをブラウザへドラッグ&ドロップする
4. 発行されたURLを共有する

## VercelでURLを作る手順

1. このプロジェクトをGitHubに置く
2. VercelでImportする
3. Build Command: `npm run build`
4. Output Directory: `out`
5. Deployする

`vercel.json` はこの設定済みです。

## ローカルプレビュー

```bash
npm run dev
```

または、静的出力を確認する場合:

```bash
npm run build
npm run preview:static
```

## 作品データ

- 表示画像: `public/book/story-01.jpg` から `story-16.jpg`
- 元画像: `source-assets/original-png/`
- 本文データ: `lib/bookPages.ts`

## 操作

- クリック / タップ: 読み始める
- 左右矢印: ページ移動
- スワイプ: ページ移動
- キーボード: `ArrowRight`, `ArrowLeft`, `Enter`, `Space`, `Backspace`
