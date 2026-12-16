
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

function Layout({ children }) {
  const { user, login, logout } = useAuth()

  return (
    <div className="app-layout">
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="site-logo">
            TechShare
          </Link>

          <nav className="header-nav">
            {user ? (
              <>
                <span className="header-user">ようこそ、{user.name}さん</span>
                <Link to="/create" className="header-link">
                  記事を書く
                </Link>
                <button className="header-button" onClick={logout}>
                  ログアウト
                </button>
              </>
            ) : (
              <button className="header-button" onClick={login}>
                ログイン
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="main-content">{children}</main>
    </div>
  )
}

export default Layout
