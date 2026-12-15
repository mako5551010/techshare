
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { useAuth } from '../contexts/AuthContext'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

function Editor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const isEdit = Boolean(id)

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(isEdit)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) {
      navigate('/')
      return
    }

    if (!isEdit) return

    const fetchArticle = async () => {
      try {
        const response = await fetch(`${API_URL}/api/articles`)

        if (!response.ok) {
          throw new Error('記事の取得に失敗しました。')
        }

        const articles = await response.json()
        const article = articles.find(
          (article) => String(article.id) === id
        )

        if (!article) {
          throw new Error('記事が見つかりません。')
        }

        if (article.author !== user.name) {
          throw new Error('この記事を編集する権限がありません。')
        }

        setTitle(article.title)
        setContent(article.content)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchArticle()
  }, [id, isEdit, user, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim() || !content.trim()) {
      setError('タイトルと本文を入力してください。')
      return
    }

    try {
      const response = await fetch(
        isEdit
          ? `${API_URL}/api/articles/${id}`
          : `${API_URL}/api/articles`,
        {
          method: isEdit ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            title,
            content,
            author: user.name
          })
        }
      )

      if (!response.ok) {
        throw new Error('記事の保存に失敗しました。')
      }

      const savedArticle = await response.json()

      navigate(
        isEdit ? `/articles/${id}` : `/articles/${savedArticle.id}`
      )
    } catch (error) {
      setError(error.message)
    }
  }

  if (!user) {
    return null
  }

  if (loading) {
    return <p>記事を読み込んでいます...</p>
  }

  return (
    <section className="editor-page">
      <h1 className="editor-heading">
        {isEdit ? '記事を編集' : '記事を書く'}
      </h1>

      {error && <p className="editor-error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <div className="editor-title-field">
          <label htmlFor="title">タイトル</label>
          <input
            className="editor-title-input"
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="editor-content-field">
          <label htmlFor="content">本文（Markdown対応）</label>
          <textarea
            className="editor-content-input"
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="12"
          />
        </div>

        <div className="editor-preview-section">
          <h2>プレビュー</h2>

          <div className="editor-preview-grid">
            <div className="editor-preview">
              <ReactMarkdown>{content}</ReactMarkdown>
            </div>

            <div className="editor-preview editor-preview-empty"></div>
          </div>
        </div>

        <div className="editor-actions">
          <button type="submit" className="editor-submit-button">
            {isEdit ? '更新する' : '投稿する'}
          </button>

          <button
            type="button"
            className="editor-cancel-button"
            onClick={() => navigate('/')}
          >
            キャンセル
          </button>
        </div>
      </form>
    </section>
  )
}

export default Editor
