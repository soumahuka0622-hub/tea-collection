# TEA COLLECTION — THE WORLD OF FINE TEA

世界中の紅茶の歴史、産地、香り、味わい、抽出方法、そして紅茶資格まで体系的に編纂したオンライン紅茶図鑑です。  
「英国の老舗ティーサロン × 高級ライフスタイルマガジン」をテーマに、アイボリー・ゴールド・ダークブラウンを基調とした気品ある余白とタイポグラフィで構築しています。

## 主な機能・コンテンツ

- **TOP（`/`）**: メインビジュアル、アーカイブ収録概要、イントロダクション、珠玉の6銘茶、主要産地ショートカット、図鑑バナー、ナレッジ導線
- **TEA ENCYCLOPEDIA（`/encyclopedia`）**: 225種類の世界の紅茶データベース。キーワード（銘柄名・原産国・産地・香り・味わい）のリアルタイム検索、カテゴリー・原産国・飲み方フィルター、ページネーション対応
- **TEA DETAIL（`/encyclopedia/[id]`）**: 各銘柄の詳細ページ（香り・味わい・渋み・コク・水色・収穫時期・抽出温度・蒸らし時間・歴史・おすすめペアリング・関連銘柄）
- **FAVORITES（`/favorites`）**: 気になる茶葉をブラウザの `localStorage` に保存・比較できるお気に入りコレクション
- **TEA ORIGIN（`/origin`）**: インド、スリランカ、中国、日本、ネパール、ケニア、台湾など11地域の茶産地ガイド
- **TEA GUIDE（`/guide`）**: 紅茶の基礎知識、歴史、製造工程（オーソドックス / CTC）、等級、淹れ方、水質、保存方法、ペアリングを解説する10章の読み物
- **TEA QUALIFICATION（`/qualification`, `/qualification/[id]`）**: 国内主要5資格（紅茶検定、ティーインストラクター、ティーアドバイザー、ティースペシャリスト、ティーアナリスト）の比較表・目的別おすすめ・ロードマップ・詳細ページ
- **ABOUT（`/about`）**: 編集方針、画像管理構造、Wikimedia Commons 出典クレジット

## 技術スタック

- **Framework**: Next.js 16 (App Router, Turbopack, Cache Components)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React + カスタム SVG ブランドアイコン

## ディレクトリ構成

```text
src/
├── app/                # 各ページルート・レイアウト・サイトマップ
├── components/         # Header, Footer, TeaCard, EncyclopediaClient 等
├── context/            # お気に入り状態管理 (FavoritesContext)
├── data/               # 紅茶225銘柄、産地、ガイド、資格、画像マッピングデータ
├── lib/                # サーバー側画像パス解決ユーティリティ
└── types/              # TypeScript 型定義
public/
└── images/             # サイトビジュアル、カテゴリー画像、個別銘柄画像
```

## 画像差し替えの仕組み

- 共通画像およびカテゴリー別フォールバック画像は `src/data/siteImages.ts` で管理されています。
- 個別銘柄の写真は `public/images/teas/<tea-id>.jpg` に配置すると自動的に読み込まれ、未配置の場合はカテゴリー別画像へフォールバックします。

## ローカル起動方法

```bash
npm install
npm run dev
```

起動後、ブラウザで `http://localhost:3000` を開いてください。

```bash
npm run lint
npm run build
```
