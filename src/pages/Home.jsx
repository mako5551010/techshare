
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

function Home() {
  const [articles, setArticles] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch(`${API_URL}/api/articles`)

        if (!response.ok) {
          throw new Error('記事の取得に失敗しました')
        }

        const data = await response.json()
        setArticles(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchArticles()
  }, [])

  const filteredArticles = articles.filter((article) => {
    const keyword = searchTerm.toLowerCase()

    return (
      article.title.toLowerCase().includes(keyword) ||
      article.content.toLowerCase().includes(keyword)
    )
  })

  if (loading) {
    return <p>記事を読み込み中...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <section className="home">
      <div className="search-area">
        <input
          type="text"
          placeholder="記事タイトル・キーワードで検索..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="article-heading">
        <h1>記事一覧</h1>
        <span className="article-count">
          {filteredArticles.length} 件
        </span>
      </div>

      <div className="article-grid">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <Link
              to={`/articles/${article.id}`}
              key={article.id}
              className="article-card"
            >
              <div className="article-icon">
                <span>▤</span>
              </div>

              <h2>{article.title}</h2>

              <p className="article-content">
                {article.content}
              </p>

              <div className="article-meta">
                <span>著者：{article.author}</span>
                <span>
                  作成日：
                  {new Date(article.createdAt).toLocaleDateString('ja-JP')}
                </span>
              </div>
            </Link>
          ))
        ) : (
          <p className="no-articles">該当する記事がありません。</p>
        )}
      </div>
    </section>
  )
}

export default Home
