# TechShare

TechShare は、プログラミングで学んだことや、つまずいたときの解決方法を記事として共有するアプリケーションです。

記事の投稿・閲覧・編集・削除ができ、Markdown形式で記事本文を表示できます。

---

## 1. 使用技術と選定理由

| 技術 | 役割・選定理由 |
|:---|:---|
| React 19 | コンポーネント単位で画面を構築する |
| Vite 8 | 高速な開発環境を構築する |
| React Router DOM 7 | URLごとに画面を切り替える |
| Context API | ログイン状態を複数の画面で共有する |
| React Markdown | Markdown形式の記事本文を表示する |
| Express 5 | JSON Serverではなく、実務でも利用されているNode.jsのWebフレームワークであり、APIを柔軟に構築できるため採用 |
| CSS | 画面のデザインやレイアウトを調整する |

---

## 2. 主な機能

- 記事一覧の表示
- 記事詳細の表示
- 記事の新規投稿
- 記事の編集
- 記事の削除
- 記事の検索
- Markdown形式の記事本文表示
- Markdownプレビュー
- ログイン・ログアウト
- ログイン状態に応じた操作ボタンの表示切り替え

---

## 3. 工夫した点・難しかった点

- JSON Serverではなく、実務でも利用されているNode.jsのWebフレームワークであり、APIを柔軟に構築できるExpressを採用しました。

  Expressは、APIのルーティングやデータ処理を柔軟に実装できるため、今回のような記事管理機能のバックエンド構築に適していると判断しました。

- フロントエンドとバックエンドの起動方法について以下の通り検討しました。最終的に、2つのターミナルで別々に起動する方式を採用しました。

### 起動方法を分けた理由

1. フロントエンドとバックエンドの動作を個別に確認できるため。
2. エラーが発生したときに、原因を切り分けやすいため。
3. Render（バックエンド）とVercel（フロントエンド）への公開構成との対応関係が分かりやすいため。

---

## 4. プロジェクト構成

```text
techshare/
├── docs/
│   └── home.png
├── server/
│   └── index.js
├── src/
│   ├── components/
│   ├── contexts/
│   ├── hooks/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── db.json
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

※ `src` 以下は主要なフォルダー・ファイルを示しています。

---

## 5. スクリーンショット

### 記事一覧
[![記事一覧を表示したTechShare](docs/home.png)](docs/home.png)

[![記事投稿・編集画面を表示したTechShare](docs/editor.png)](docs/editor.png)

[![記事詳細を表示したTechShare](docs/detail.png)](docs/detail.png)
---

## 6. ローカルでの起動方法

### ① パッケージのインストール

プロジェクトのルートディレクトリで、VS Codeの統合ターミナル（PowerShell）を開き、以下を実行します。

```powershell
npm.cmd install
```

### ② バックエンドの起動

1つ目のターミナルで以下を実行します。

```powershell
node server/index.js
```

起動すると、以下のメッセージが表示されます。

```text
API server running: http://localhost:3001
```

### ③ フロントエンドの起動

2つ目のターミナルを開き、以下を実行します。

```powershell
npm.cmd run dev
```

表示されたURLをブラウザで開きます。

**通常のアクセス先：**

[http://localhost:5173](http://localhost:5173)

※ フロントエンドとバックエンドは、それぞれ別のターミナルで起動したまま使用します。

---

## 7. API一覧

| メソッド | エンドポイント | 機能 |
|:---:|:---|:---|
| GET | `/api/articles` | 記事一覧の取得 |
| GET | `/api/articles/:id` | 記事詳細の取得 |
| POST | `/api/articles` | 記事の新規投稿 |
| PUT | `/api/articles/:id` | 記事の編集 |
| DELETE | `/api/articles/:id` | 記事の削除 |

---

## 8. データ管理

記事データは、プロジェクト直下の `db.json` にJSON形式で保存します。

記事データには以下の項目を使用します。

| 項目 | 内容 |
|:---|:---|
| `id` | 記事ID |
| `title` | 記事タイトル |
| `content` | 記事本文 |
| `author` | 著者名 |
| `createdAt` | 作成日 |

---

## 9. 開発用コマンド

### フロントエンド起動

```powershell
npm.cmd run dev
```

### 本番用ビルド

```powershell
npm.cmd run build
```

### コードチェック

```powershell
npm.cmd run lint
```

### ビルド結果のプレビュー

```powershell
npm.cmd run preview
```

---

## 10. 公開について

以下のサービスを利用して公開しています。

- **GitHub**：ソースコード管理・公開
- **Render**：バックエンド
- **Vercel**：フロントエンド

**公開URL：**

- GitHub：[TechShare リポジトリ](https://github.com/mako5551010/techshare)
- Render：[バックエンド API（記事一覧）](https://techshare-anjs.onrender.com/api/articles)
- Vercel：[TechShare アプリケーション](https://techshare-beryl.vercel.app/)