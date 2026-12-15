
import express from 'express';
import cors from 'cors';
import fs from 'node:fs/promises';
import path from 'node:path';

const app = express();
const PORT = process.env.PORT || 3001;

// ミドルウェア
app.use(cors());
app.use(express.json());

// データファイルの場所
const DB_PATH = path.join(process.cwd(), 'db.json');

// 記事データを読み込む
const readArticles = async () => {
  const data = await fs.readFile(DB_PATH, 'utf-8');
  return JSON.parse(data).articles;
};

// 記事データを書き込む
const writeArticles = async (articles) => {
  const data = JSON.stringify({ articles }, null, 2);
  await fs.writeFile(DB_PATH, data, 'utf-8');
};

// ① 記事一覧を取得
app.get('/api/articles', async (req, res) => {
  try {
    const articles = await readArticles();
    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: '記事の取得に失敗しました' });
  }
});

// ② 記事詳細を取得
app.get('/api/articles/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);

    const articles = await readArticles();
    const article = articles.find(
      article => Number(article.id) === id
    );

    if (!article) {
      return res.status(404).json({
        message: '記事が見つかりません'
      });
    }

    res.json(article);
  } catch (error) {
    res.status(500).json({
      message: '記事の取得に失敗しました'
    });
  }
});

// ③ 新しい記事を投稿
app.post('/api/articles', async (req, res) => {
  try {
    const { title, content, author } = req.body;

    if (!title || !content || !author) {
      return res.status(400).json({
        message: 'タイトル・本文・著者は必須です'
      });
    }

    const articles = await readArticles();

    const newArticle = {
      id: Date.now(),
      title,
      content,
      author,
      createdAt: new Date().toISOString().slice(0, 10)
    };

    articles.push(newArticle);
    await writeArticles(articles);

    res.status(201).json(newArticle);
  } catch (error) {
    res.status(500).json({ message: '記事の投稿に失敗しました' });
  }
});

// ④ 記事を編集
app.put('/api/articles/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { title, content, author } = req.body;

    if (!title || !content || !author) {
      return res.status(400).json({
        message: 'タイトル・本文・著者は必須です'
      });
    }

    const articles = await readArticles();
    const index = articles.findIndex(
      article => Number(article.id) === id
    );

    if (index === -1) {
      return res.status(404).json({
        message: '記事が見つかりません'
      });
    }

    const updatedArticle = {
      ...articles[index],
      title,
      content,
      author
    };

    articles[index] = updatedArticle;
    await writeArticles(articles);

    res.json(updatedArticle);
  } catch (error) {
    res.status(500).json({ message: '記事の編集に失敗しました' });
  }
});

// ⑤ 記事を削除
app.delete('/api/articles/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const articles = await readArticles();
    const filteredArticles = articles.filter(
      article => Number(article.id) !== id
    );

    if (filteredArticles.length === articles.length) {
      return res.status(404).json({
        message: '記事が見つかりません'
      });
    }

    await writeArticles(filteredArticles);

    res.json({ message: '記事を削除しました' });
  } catch (error) {
    res.status(500).json({ message: '記事の削除に失敗しました' });
  }
});

// サーバー起動
app.listen(PORT, () => {
  console.log(`API server running: http://localhost:${PORT}`);
});
