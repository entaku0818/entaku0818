# GitHub Wrapped 2026 公開記録

## 変更・保全

- 本人依頼の指定画像と詳細URLを、日英ホームの個人開発紹介の直後に「年間開発活動 / A year of building」として追加。
- 既存のsurface・ink・muted・accent、余白、角丸に合わせた小追加。累計4万DL・プロフィール・README・デザイン案は変更しない。
- 日英文言・altをlabelsに集約。画像は幅100%・高さ自動、1200×630の寸法付き。常設のテキスト詳細リンクは画像とは別に描画するため、画像失敗・JavaScript無効でも利用可能。
- 外部画像は通常のimgで参照し、SVG許可や画像プロキシ設定の追加なし。
- 開始時main `5103213c7b58a9259de951503c714d971e8bc291`、未コミット差分なし。fetch / pull --ff-onlyで最新確認。今回分のみコミット、通常pushから既存Vercel自動公開を使用。

## 検証

- 2026-12-10 JST: 指定画像HTTP 200、Content-Type image/png、実データPNG 1200×630。
- 指定詳細URLは /profiles/entaku0818 へ転送され最終HTTP 200。実装では指定元URLを保持。Chromeでも詳細ページを確認。
- lint / type-check / readme:check 成功。Jest 6 suites・72 tests成功、追加部分のみ日英snapshot更新。
- production build成功、12静的ページ生成。既存lib/personal.ts経由のNFT trace警告1件。自動生成next-env.d.ts差分は戻して除外。
- Chrome拡張接続ホストが利用不可のため、web-viewスキルに従いChrome本体CUAを使用。Playwright不使用。

## 公開・表示確認

公開SHA・deploy・本番日英desktop/mobile確認結果は、公開後に追記する。

## 未確認

外部サービスの将来の可用性・カード集計の正確性は保証しない。表示数値を当サイト固有の実績値として転記していない。
