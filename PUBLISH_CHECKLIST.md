# 公開前チェックリスト

## 1. 静的ファイルを作る

```bash
npm install
npm run package:static
npm run package:portable
```

成功すると、次の2つができます。

- `out/`
- `mizutamari-no-hikari-static.zip`
- `mizutamari-no-hikari-portable.zip`

## 2. Netlify Dropで公開する

1. <https://app.netlify.com/drop> を開く
2. `mizutamari-no-hikari-static.zip` を展開する
3. 展開された `out/` フォルダをドラッグ&ドロップする
4. 発行されたURLを開いて確認する
5. そのURLを共有する

## 3. 確認すること

- 表紙が表示される
- クリックまたはタップで読み始められる
- 左右矢印でページ移動できる
- スワイプでページ移動できる
- 16場面すべて読める
- 最終ページで止まり、自動終了しない
- スマホで横スクロールが出ない

## 3.5. 公開前にファイルだけで確認する

`mizutamari-no-hikari-portable.zip` を展開し、`portable/index.html` をブラウザで開いてください。

これはURL公開前の確認用です。一般公開にはNetlify/VercelでURLを発行してください。

## 4. Vercelで公開する場合

Vercelにこのプロジェクトをインポートしてください。

- Build Command: `npm run build`
- Output Directory: `out`

`vercel.json` に同じ設定を入れています。

## 5. GitHub Pagesで公開する場合

このプロジェクトには、ビルド不要で公開できる `docs/` フォルダも入っています。

1. このプロジェクトをGitHubリポジトリへアップロードする
2. GitHubのリポジトリ画面で Settings → Pages を開く
3. Source を `Deploy from a branch` にする
4. Branch を `main`、Folder を `/docs` にする
5. Saveする
6. 数分後に表示されるGitHub Pages URLを開いて確認する

GitHub Pagesでは `docs/index.html` がそのまま表示されます。
