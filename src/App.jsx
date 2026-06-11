import { useState } from 'react'
import Login from './components/Login'
import Signup from './components/Signup'
import './App.css'

export default function App() {
  const [page, setPage] = useState('login')
  const [user, setUser] = useState(null)

  const handleLogin = (username) => {
    setUser(username)
    setPage('dashboard')
  }

  const handleSignup = () => {
  setPage('login')
}

  return (
    <div className="app">
      {page === 'login' && (
        <Login onLogin={handleLogin} onSignup={() => setPage('signup')} />
      )}
      {page === 'signup' && (
        <Signup onSignup={handleSignup} onBack={() => setPage('login')} />
      )}
      {page === 'dashboard' && <h1>welcome, {user}!</h1>}
    </div>
  )
}