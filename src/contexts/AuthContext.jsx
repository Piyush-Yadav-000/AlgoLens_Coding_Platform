import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import api from '../services/api'
import { toast } from 'react-hot-toast'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  //  CRITICAL: Load from localStorage FIRST (instant)
  useEffect(() => {
    const token = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')
    
    if (token && savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        console.log('✅ LOADED FROM LOCALSTORAGE:', userData)
        setUser(userData)
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      } catch (e) {
        console.error('❌ Corrupted localStorage user:', e)
        localStorage.removeItem('user')
      }
    }
    
    setLoading(false)
  }, [])

  //  BACKGROUND: Verify token + fetch fresh data
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token && !user) {
      console.log('🔄 Verifying token...')
      api.get('/auth/me')
        .then(response => {
          const fullUser = { 
            id: response.data.id,
            username: response.data.username,
            token 
          }
          setUser(fullUser)
          localStorage.setItem('user', JSON.stringify(fullUser))  // ✅ PERSIST
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`
          console.log('✅ TOKEN VERIFIED:', fullUser)
        })
        .catch(err => {
          console.error('❌ Token invalid:', err)
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          setUser(null)
        })
    }
  }, [])

  const login = useCallback(async (credentials) => {
    console.log('🔐 Logging in:', credentials)
    const response = await api.post('/auth/login', credentials)
    const { token, username, id } = response.data
    
    const fullUser = { id, username, token }
    
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(fullUser))  
    
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    setUser(fullUser)
    
    toast.success(`Welcome back, ${username}!`)
    return fullUser
  }, [])

  const register = useCallback(async (userData) => {
    const response = await api.post('/auth/register', userData)
    const { token, username, id } = response.data
    
    const fullUser = { id, username, token }
    
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(fullUser))
    
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    setUser(fullUser)
    
    toast.success('Account created! Welcome aboard!')
    return fullUser
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')  
    api.defaults.headers.common['Authorization'] = null
    setUser(null)
    toast.success('Logged out successfully')
  }, [])

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user && !!localStorage.getItem('token'),
    loading
  }

  // ✅ NEVER show children while loading
  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
