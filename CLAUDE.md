# 株式会社ORiON 公式サイト

orion2026.jp の公式サイト（静的HTML）。

## 技術スタック
- 静的HTML / CSS / JavaScript（フレームワークなし）
- **Netlify** でホスティング（自動デプロイ）

## デプロイ
- GitHub: `https://github.com/tatnsn/-orion2026-lp`
- 本番URL: `https://orion2026.jp`
- `master` にプッシュ → GitHub Actions → Netlify 自動デプロイ

## ファイル構成
- `index.html` — メインページ（企業理念・会社情報・事業内容・フォーム）
- `works.js` — 実績・開催予定のデータ（案件の追加はここだけ編集）
- `flyers/` — フライヤー画像
- `main.js` / `style.css` — 動作と見た目
- `privacy.html` — プライバシーポリシー
- `orion-logo.png` — ロゴ画像
- `og-image.jpg` / `favicon.png` / `apple-touch-icon.png` — SNS共有画像・アイコン
- `robots.txt` / `sitemap.xml` — SEO設定
- `netlify.toml` — Netlifyヘッダー設定

## コード変更後のデプロイ手順
```bash
git add <ファイル>
git commit -m "メッセージ"
git push origin master
# → GitHub Actions が自動でNetlifyにデプロイ（orion2026.jp に反映）
```
