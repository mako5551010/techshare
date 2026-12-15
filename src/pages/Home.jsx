import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useSearch from '../hooks/useSearch'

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
          throw new Error('記事の取得に失敗しました。')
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

  const filteredArticles = useSearch(articles, searchTerm)

  if (loading) {
    return <p>記事を読み込んでいます...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <section>
      <h1>記事一覧</h1>

      <input
        type="search"
        placeholder="記事を検索"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {filteredArticles.length === 0 ? (
        <p>記事が見つかりません。</p>
      ) : (
        <div>
          {filteredArticles.map((article) => (
            <article key={article.id}>
              <h2>
                <Link to={`/articles/${article.id}`}>
                  {article.title}
                </Link>
              </h2>

              <p>{article.content}</p>
              <p>著者：{article.author}</p>
              <p>{article.createdAt}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Home