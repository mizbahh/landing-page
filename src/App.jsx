import { useState } from 'react'
import Login from './components/Login'
import './App.css'

export default function App() {
  const [page, setPage] = useState('login')
  const [user, setUser] = useState(null)

  const handleLogin = (username) => {
    setUser(username)
    setPage('dashboard')
  }

  return (
    <div className="app">
      {page === 'login' && <Login onLogin={handleLogin} />}
      {page === 'dashboard' && <h1>Welcome, {user}!</h1>}
    </div>
  )
}