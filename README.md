# レシート読み込み家計簿

レシート画像をアップロードすると、Claude API（claude-haiku-4-5）が内容を自動で読み取り、
商品名・金額・日付・カテゴリを抽出して家計簿として管理できるWebアプリです。

## 構成

- `client/` — React（Vite）フロントエンド
- `server/` — Node.js（Express）バックエンド。Claude APIの呼び出しはここで行い、APIキーはブラウザに渡さない

## セットアップ

### 1. バックエンド

```sh
cd server
npm install
cp .env.example .env
# .env を編集して ANTHROPIC_API_KEY を設定する
npm run dev
```

### 2. フロントエンド

```sh
cd client
npm install
npm run dev
```

ブラウザで `http://localhost:5173` を開いてください。フロントエンドの `/api` リクエストは
Viteの開発サーバー設定により自動でバックエンド（`http://localhost:3001`）にプロキシされます。

## 機能

- レシート画像のアップロード → Claude Vision（claude-haiku-4-5）による自動読み取り
- 商品名・金額・日付の一覧表示
- カテゴリ別（食費・日用品・外食など）の自動分類・集計
- Chart.jsによるカテゴリ別円グラフ・月別棒グラフ
- ローカルストレージへの永続化（リロードしてもデータは消えない）
