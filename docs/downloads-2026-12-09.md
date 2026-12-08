# 累計ダウンロード数への変更（2026-12-09）

## 公開値・根拠

ヒーローの紹介アプリ数カードを、日本語「累計4万DL以上」、英語「40K+ downloads / Lifetime downloads of my apps」へ変更する。全個人開発アプリの累計について、確認済み5アプリの全期間初回DL合計40,248件を40,000件へ切り下げた下限。本人の最新指定「４万以上でええやろ」に従う。未取得アプリを0とせず、全アプリを精密取得した総数とは称さない。

App Store Connectへ本人の既存ログインで読取のみ実施。各アプリのAnalytics → メトリックス → 初回ダウンロード数（`measureKey=units`）→ プリセット「全期間」（`dateSpec=ltd`）。地域・流入元等の追加フィルターなし（全世界）。表の「合計」を採用し、丸められた上部KPI表示は使用していない。取得日は2026-12-09 JST、最終日は2026-12-07 UTC。

| アプリ | App Store ID | ASC全期間 | 表の初回DL合計 |
| --- | --- | --- | ---: |
| シンプル録音 | 6443528409 | 2022-10-09〜2026-12-07 | 33,121 |
| ClipKit | 6759832862 | 2026-04-07〜2026-12-07 | 1,213 |
| 読み上げナレーター | 6478449537 | 2024-03-07〜2026-12-07 | 5,249 |
| Smart Player | 6740053785 | 2025-01-09〜2026-12-07 | 385 |
| Speedmeter | 6756532069 | 2026-01-13〜2026-12-07 | 280 |
| 確認済み合計 | | | 40,248 |

読取URLは各IDの `/analytics/metrics?chartType=singleaxis&dateSpec=ltd&frequency=day&measureKey=units`。日次表が500行までの仮想表示でも、全期間の集計行を使用し、見える500日分を累計としたものではない。初回DLのヘルプも読取り、App Store対象デバイスの初回ダウンロードと確認した。アプリ間の同一人物は重複しうるため、利用者人数ではない。

紹介3アプリ39,583件に、別アプリ2本の385＋280＝665件（必要な417件以上）を追加して40,248件と確認。別アプリ同士の合計であり、紹介3アプリの期間DLを再加算していない。期間cacheは今回の証明に使わず、5本ともASCの全期間値を使用した。

本人の最新指示で、日英とも公開カードの長文注記を削除し「累計4万DL以上 / 40K+ downloads」と簡潔なラベルのみを表示。数値の定義・対象・確認日はこのdocsへ保持する。再ダウンロード、アップデート、端末インストール数、Firebaseアクティブ人数は加算していない。Androidや他アプリの未取得値を0に置き換えていない。13年＋／開発歴の実績カードも日英で削除し、2列構成へ変更。年表や職歴の本文は維持する。

既存memoのanalytics cacheは2026年4月以降の一部期間のみで、古い一部セグメント問題・欠測も記録されているため、今回の数値根拠には採用しなかった。既存の本人提示の累計値は調査範囲の文書には見つからず。認証情報・Cookie・ダウンロード日別生データ・ASC画面の私的スクリーンショットは公開repoへ保存していない。本表は今回公開する数値を検算するアプリ別集計のみ。

## 変更・保全

- `content/downloads.ts` を日英共通の確認済み下限とし、`content/labels.ts` のカードへ適用。紹介アプリのセクション数は3本を維持。
- `CLAUDE.md`、既存日英snapshot、紹介数カードを前提にしていた既存テストを更新。
- 開始時mainは45f5f41、未コミット差分なし。fetchおよびls-remoteで公開mainが5773ee8であると確認。既存の未公開3コミット（90b22a1、848bc4f、45f5f41）は `preserved/pre-download-metric-20261209` に保全し、`git reset --keep origin/main` でmainを公開基点に揃えた。既存プロフィール改稿は今回公開へ混ぜない。PR・force pushなし。
- 既存deploy方式はmain push → Vercel自動production deploy → entaku.dev。

## 検証・公開記録

- `npm run lint`、`npm run type-check`、`npm run readme:check` 成功。
- Jest 6 suite / 72 tests成功、日英snapshot更新済み。紹介アプリ数をヒーロー値と同一視する既存テストを累計下限と削除対象の不在の検証へ変更。
- `npm run build` 成功（12静的ページ生成）。初回sandbox内Turbopack最適化が進まず、今回のプロセスだけ終了し通常権限環境で再実行して成功。`lib/personal.ts`由来のNFTトレース警告1件があるがビルドは成功。今回対象外の既存ファイルを変更して警告除去は行っていない。
- buildが自動更新した`next-env.d.ts`は元に戻して今回変更に含めない。
- ローカルChromeで日英desktop／320 CSS pxの描画を確認。日本語見出しは2行で「つくる。測る。／改善する。」、英語も2行で収まり、文字切れなし。全体デザイン改善自体は画像案の選択待ち。
- 公開実装SHA: `91e2c55defe138abf15e88bcc31d85157d930248`。main通常push済み、ls-remote一致確認。既存3コミットは保存ブランチの45f5f41へ保全済み。
- [GitHub CI](https://github.com/entaku0818/entaku0818/actions/runs/48096009160): completed / success、Lint・Type Check・TestとBuild成功。
- [Vercel production deployment](https://vercel.com/entaku0818s-projects/entaku0818.github.io/E15jtvD5oExRJX7ZRdBNtWgvARWH): success。GitHub deployment ID8383096876、対象SHA一致、2026-12-08T15:38:49Z（12/9 00:38:49 JST）。実deployment URL: https://entaku0818github-a4mwy7ys2-entaku0818s-projects.vercel.app
- 2026-12-09 00:40 JST頃、本番 https://entaku.dev/ と /en をChromeで目視。最終値「累計4万DL以上」「40K+ downloads」、4.2評価、2カード構成、新見出し、長文DL注記・開発歴カードの削除を確認。既存count-upアニメーションの途中値を最終値とせず、停止後に照合。
- 本番日英6ページをcurl（TLS検証あり）で取得し、新見出し・数値・削除・Personal計測文章・Articles各14記事を確認。日英フォーム1個ずつ、name/email/budget/message/websiteの既存項目が存在。実メール送信は未実施。
- 生のブラウザ画像はbookmark等を含むため公開repoへ追加せず、`/private/tmp/entaku-production-ja.png`、`/private/tmp/entaku-production-en.png`へローカル限定保存。

## 未確認

Androidおよび確認済み5アプリ以外の累計は今回未取得。全個人開発アプリの完全合計やユニーク人数は未確定。追加ASO・他アプリ変更は範囲外。
