# entaku.dev 訴求・デザイン改善（2026-12-09）

## 最新の本人方針

主軸は、手を動かすフロントエンド・iOS/Android・Web・バックエンド実装と、計測設計・データ分析・効果測定から改善まで。見出し「つくる。測る。改善する。」／英語「Build. Measure. Improve.」。トップ、できること、概要、Personal、相談導線、metadata、footer、生成READMEを日英で整合。既存職歴と本人が述べた経験を基にし、データサイエンティストや専門アーキテクトの肩書き、統計的因果実証、未確認の業績を加えていない。設計相談は必要時の補助に位置づけ、歴史的な設計実績は保全する。

数値は[数値根拠](../downloads-2026-12-09.md)の確認済み40,248件を下限4万DLとして表示。長文注記と13年＋カードは本人の最新指示で日英から削除。年表は残す。

## 現行画面の確認と改善の狙い

Chrome拡張ホストは利用不可、本人指定に従いネイティブChrome computer-useで観察。Playwright不使用。

- desktop: 中央ヒーローが大きく、2段ナビと縦余白により、実物アプリを認識するまでの距離が長い。
- 320 CSS px mobile: 2段ナビ、見出し、長文、CTAが縦に積み重なり、最初の画面にアプリの実物が入らない。説明の比重が大きい。
- 改善案では一貫したタイポ・余白・色・ナビと、実物アプリを早く見せる情報階層を検討。相談フォーム、記事リンク、日英切替を保つ。

撮影元画像（ローカル限定。ブラウザのbookmark等を含むため公開repoには保存しない）:
- `/private/tmp/entaku-before-desktop-hero.png` — 現公開desktopヒーロー
- `/private/tmp/entaku-before-desktop.png` — 現公開desktop実績帯
- `/private/tmp/entaku-before-mobile.png` — 現公開320px表示

3案はこれら実画面と`public/apps/*-20261109.webp`をImage Genへ添付して作成する。

## 全体デザインの選択待ち

Product Design index → user-context preflight（saved contextなし）→ get-context → ideateを適用。既存コード・URLと目的は明確で、追加のbrief確認は不要。

`ideate/SKILL.md`の明示規則「After generating options, stop for the user's selection before any build work begins.」に従い、全体デザインの実装は3画像案を提示し本人の選択を待つ。許可済みの文章・数値・カード削除は独立して検証・公開する。選択待ちをタスク全体の完了と扱わない。

## 検証・公開

- lint、type-check、readme:check成功。Jest6suite/72tests成功、日英snapshot更新。
- 最終production build成功、静的12ページ生成。既存lib/personal.tsのNFTトレース警告1件あり。
- ローカルHTTPで日英トップの新見出し、4万表示、注記・開発歴カードの不在、Personalの計測文、Articles各14記事を確認。
- Chromeの操作が他の手動操作と競合するため、最終描画は本番公開後に改めて確認する。
- SHA、deploy、本番結果は後追記。

## 画像案（チャットで表示された順）

1. [画像1](option-1.png)
2. [画像2](option-2.png)
3. [画像3](option-3.png)

この3画像は全体改修の選択用モックで、本番スクリーンショットではない。生成画像内のアプリアイコン・リンク先・文章には近似や架空要素があり、実装では既存の本物アセット・実在記事・実際の配信OSへ照合する。特に4万DLは個人アプリ合計の下限で、単一アプリの実績へ転用しない。画像内の例示テキストを新たな数値根拠としない。選択前に全体デザインのコード変更はしない。
