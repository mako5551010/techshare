# TechShare

TechShare は、記事の投稿・閲覧・編集・削除ができる記事共有アプリケーションです。

React を使用したフロントエンドと、Express を使用したバックエンドで構成されています。

## 使用技術

### フロントエンド
- React 19
- Vite 8
- React Router DOM 7
- React Markdown

### バックエンド
- Node.js
- Express 5
- CORS

### データ管理
- JSONファイル（db.json）

## 主な機能

- 記事一覧の表示
- 記事詳細の表示
- 記事の新規投稿
- 記事の編集
- 記事の削除
- Markdown形式の記事本文表示
- ログイン・ログアウト（画面上の認証状態管理）

## プロジェクト構成

```text
techshare/
├── server/
│   └── index.js
├── src/
│   ├── ...
│   └── ...
├── db.json
├── index.html
├── package.json
└── README.md
```

## 起動方法

### 1. パッケージのインストール

プロジェクトのルートディレクトリで実行します。

```bash
npm install
```

### 2. バックエンドの起動

VS Codeのターミナルを開き、以下を実行します。

```bash
node server/index.js
```

以下のメッセージが表示されれば起動成功です。

```text
API server running: http://localhost:3001
```

### 3. フロントエンドの起動

別のターミナルを開き、以下を実行します。

```bash
npm run dev
```

表示されたURLにブラウザからアクセスします。

通常のアクセス先：

http://localhost:5173

※ フロントエンドとバックエンドは、それぞれ別のターミナルで起動したまま使用します。

## API一覧

| メソッド | エンドポイント | 機能 |
|---|---|---|
| GET | /api/articles | 記事一覧の取得 |
| GET | /api/articles/:id | 記事詳細の取得 |
| POST | /api/articles | 記事の新規投稿 |
| PUT | /api/articles/:id | 記事の編集 |
| DELETE | /api/articles/:id | 記事の削除 |

## データ管理

記事データは、プロジェクト直下の `db.json` にJSON形式で保存します。

記事データには以下の項目を使用します。

| 項目 | 内容 |
|---|---|
| id | 記事ID |
| title | 記事タイトル |
| content | 記事本文 |
| author | 著者名 |
| createdAt | 投稿日 |

## 開発用コマンド

### フロントエンド起動

```bash
npm run dev
```

### 本番用ビルド

```bash
npm run build
```

### コードチェック

```bash
npm run lint
```

### ビルド結果のプレビュー

```bash
npm run preview
```

## 注意事項

- バックエンドとフロントエンドは別々に起動してください。
- バックエンドのポート番号は `3001` です。
- フロントエンドの開発サーバーは Vite を使用します。
- 記事データは `db.json` に保存されます。