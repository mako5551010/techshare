import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { useAuth } from '../contexts/AuthContext'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

function Article() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await fetch(`${API_URL}/api/articles`)

        if (!response.ok) {
          throw new Error('記事の取得に失敗しました。')
        }

        const articles = await response.json()
        const foundArticle = articles.find(
          (article) => String(article.id) === id
        )

        if (!foundArticle) {
          throw new Error('記事が見つかりません。')
        }

        setArticle(foundArticle)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchArticle()
  }, [id])

  const handleDelete = async () => {
    if (!window.confirm('この記事を削除しますか？')) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/api/articles/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('記事の削除に失敗しました。')
      }

      navigate('/')
    } catch (error) {
      setError(error.message)
    }
  }

  if (loading) {
    return <p>記事を読み込んでいます...</p>
  }

  if (error) {
    return (
      <section>
        <p>{error}</p>
        <Link to="/" className="article-back-link">
        記事一覧へ戻る
        </Link>
      </section>
    )
  }

  const isAuthor = user && user.name === article.author

  return (
    <article>
      <h1>{article.title}</h1>

      <p>著者：{article.author}</p>
      <p>投稿日：{article.createdAt}</p>

      <ReactMarkdown>
        {article.content}
      </ReactMarkdown>

      {isAuthor && (
      <div className="article-actions">
        <Link
          to={`/edit/${article.id}`}
          className="article-edit-button"
        >
          編集
        </Link>

        <button
          className="article-delete-button"
          onClick={handleDelete}
        >
          削除
        </button>
      </div>
      )}

      <p>
        <Link to="/" className="article-back-link">
        記事一覧へ戻る
        </Link>
      </p>
    </article>
  )
}

export default Article