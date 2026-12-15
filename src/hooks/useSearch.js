import { useMemo } from 'react'

function useSearch(articles, searchTerm) {
  const filteredArticles = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase()

    if (!keyword) {
      return articles
    }

    return articles.filter((article) => {
      return (
        article.title.toLowerCase().includes(keyword) ||
        article.content.toLowerCase().includes(keyword)
      )
    })
  }, [articles, searchTerm])

  return filteredArticles
}

export default useSearch