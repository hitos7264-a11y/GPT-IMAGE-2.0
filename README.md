# GPT IMAGE 2.0 — 2026.4.22

OpenAIが2026年4月21日に公開した画像生成AI「gpt-image-2 / ChatGPT Images 2.0」を
徹底解説するスマホ特化のモダンUIサイト。

## 🎯 プロジェクトのゴール

- 原稿4本（概要／SNS／感想／訂正レポート）を**一文字一文字**把握した上で、
  **訂正レポートの内容を最も信頼できる情報として最優先**に反映すること。
- スマホで片手で読める、長尺の特集サイトに仕上げること。
- 進捗バーは導入しない（ユーザー要件）。

## ✅ 実装済み機能（章構成）

| ファイル | 章 | 内容 |
|---|---|---|
| `index.html` | ランディング | ヒーロー／KPI／ハブナビ／TL;DR／Arena ELO図／タイムライン |
| `overview.html` | 第1章 概要 | 新モデルの正体・Thinkingモード・多言語描画 |
| `spec.html` | 第2章 スペック | シングルパス設計・解像度・料金・安全性（**訂正④反映**） |
| `rivals.html` | 第3章 他社AI | Nano Banana Pro / FLUX.2 / Midjourney v7 / MAI / 中国勢（**訂正③反映**） |
| `comparison.html` | 第4章 比較 | 解像度・文字・推論＆マルチ・価格の4軸 |
| `advantage.html` | 第5章 優位性 | ChatGPTプラットフォーム／生産品質戦略（**訂正①②反映**） |
| `impact.html` | 第6章 衝撃 | クリエイティブ産業／教育・ビジネス／偽情報と信用 |
| `sns.html` | 第7章 SNS | リーク期〜Hacker Newsまでの投稿**全66件収録** |
| `impressions.html` | 第8章 感想 | 「AIで作った」と見破れる時代の終わり + AIとしての率直な感想 |
| `corrections.html` | Corrections | 訂正4件を誤/正並置で全開示 |

## 🧭 公開済みの主要エントリURI

- `/index.html` — トップ
- `/overview.html` — 第1章
- `/spec.html` — 第2章
- `/rivals.html` — 第3章
- `/comparison.html` — 第4章
- `/advantage.html` — 第5章
- `/impact.html` — 第6章
- `/sns.html` — 第7章（SNS本文にアンカー `#s1`〜`#s9`）
- `/impressions.html` — 第8章
- `/corrections.html` — 訂正4件

## 🛠 反映済みの訂正（4件すべて）

1. **Sora 停止タイミング** — 「2026年3月に一度たたみ」→「2026年3月24日に終了を発表（アプリ停止は4月26日予定／API停止は9月24日予定）」
2. **ChatGPT 世界月間訪問者数** — 「2026年4月時点で約53億5000万」→「2026年2月時点で約53億5000万、3月には約57億3000万まで回復（4月は集計途中）」
3. **Nano Banana Pro の Arena ELO** — 「1235で2位」→「約1,251〜1,270で2位（GPT Image 2リリース直前〜直後）」
4. **gpt-image-1.5 の構造** — 「GPT-4oにくっついて動く二段階方式」→「独立した画像生成モデル。ChatGPT上の二段構成の前処理はGPT-4oに限らずGPT-5やo系推論モデル等」

## 🎨 デザイン仕様

- ダークベースのモダンUI
- ブランドグラデーション `#7b5cff → #3eb0ff → #48e8b0`
- ガラスモーフィズム・オーロラ背景・固定ボトムナビ
- セーフエリア対応（iOSノッチ）
- `@media (max-width: 360px)` で小型端末にもフィット
- **進捗バーは一切実装していません**（ユーザー要件）

## 📁 ファイル構成

```
/
├── index.html
├── overview.html
├── spec.html
├── rivals.html
├── comparison.html
├── advantage.html
├── impact.html
├── sns.html
├── impressions.html
├── corrections.html
├── README.md
├── css/
│   └── style.css         (デザインシステム一式／約31KB)
├── js/
│   └── main.js           (IntersectionObserver / bar animation / active nav)
└── source/               (原資料・参照用)
    ├── main.txt
    ├── sns.txt
    ├── impressions.txt
    └── corrections.txt
```

## 💾 データモデル

静的サイトのためサーバサイドのDB/APIは使用していません。
コンテンツはすべてHTMLに直接エンベッドしています。

## 🚀 未実装 / 今後の候補

- OGP画像、favicon、apple-touch-icon
- ダーク／ライトのテーマ切替
- 多言語（英語版）
- サイト内検索
- 章ごとのPDFエクスポート
- スクロール位置の章間永続化

## 🌐 デプロイ

公開するには「Publish」タブから1クリックでデプロイしてください。
