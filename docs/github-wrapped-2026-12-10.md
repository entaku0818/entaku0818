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

- 公開実装SHA: `4f557d40223ffd2dcabb435520911c32d86ac72a`、main push済み。
- [GitHub CI](https://github.com/entaku0818/entaku0818/actions/runs/48532517637): completed / success（lint・型・README同期・72テスト・build）。
- [Vercel production](https://vercel.com/entaku0818s-projects/entaku0818.github.io/BTnmKbA6KH6NRiiUvWHB3keTki7o): success。GitHub deployment `8438881572`、対象SHA一致。実URL: https://entaku0818github-miq44c7ub-entaku0818s-projects.vercel.app
- 本番 https://entaku.dev/ と https://entaku.dev/en はHTTP 200。配信HTMLで指定画像URL・日英alt・1200×630・別々の画像リンクとテキストリンク（計2個）を確認。既存累計DL表示も存続。
- Chrome AXで本番日本語の年間開発活動・説明・両リンクの反映を確認。ただし実際のdesktop/mobile描画・320pxの収まり・画像表示は未確認。本人の最終指示によりブラウザ操作を終了し、CLI/APIによる日英の最新HTML確認で完了とした。
- Chrome本体が別タブのTailscale管理画面へ切り替わり、最新状態の読み取りが自動承認レビューで「依頼外の私的DNS情報へのアクセス」として拒否された。無関係画面の操作は行わず停止。本人は追加Chrome操作を行わず、安全なCLI/API確認で完了するよう指示。

- 最終CLI取得の本番日英HTMLで、見出し「年間開発活動 / A year of building」、指定src、日英alt、指定詳細href（画像・テキストの2個）が完全一致することを検証。
- モバイル幅対応はコードの `w-full h-auto` と `max-w-3xl`、画像寸法、生成buildで確認した範囲。画像失敗時の導線は、画像のロード状態に依存せず常設テキストリンクをSSR出力する構造と本番HTMLで確認した範囲。実ブラウザでの幅測定や画像失敗の再現試験は行っていない。
- 本文・画像等のサイト実装は公開SHA以降変更していない。公開後の追記はこの記録のみ。

## 未確認

外部サービスの将来の可用性・カード集計の正確性は保証しない。表示数値を当サイト固有の実績値として転記していない。
