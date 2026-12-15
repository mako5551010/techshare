import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

function Layout({ children }) {
  const { user, login, logout } = useAuth()

  return (
    <div>
      <header>
        <Link to="/">TechShare</Link>

        <nav>
          {user ? (
            <>
              <span>{user.name}</span>
              <Link to="/create">記事を書く</Link>
              <button onClick={logout}>ログアウト</button>
            </>
          ) : (
            <button onClick={login}>ログイン</button>
          )}
        </nav>
      </header>

      <main>{children}</main>
    </div>
  )
}

export default Layout

