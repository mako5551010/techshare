import { createContext, useContext, useState } from 'react'

// Contextを作成
const AuthContext = createContext()

// ログイン情報を管理するProvider
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  // ログイン
  const login = () => {
    setUser({ name: 'Tech Taro' })
  }

  // ログアウト
  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// Contextを利用するカスタムフック
export function useAuth() {
  return useContext(AuthContext)
}