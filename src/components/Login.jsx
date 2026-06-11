import { useState } from 'react'

export default function Login({ onLogin, onSignup }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username || !password) {
      setError('please fill in both fields.')
      return
    }
    if (password.length < 4) {
      setError('password must be at least 4 characters.')
      return
    }
    setError('')
    onLogin(username)
  }

  return (
    <div className="card">
      <h2>welcome back</h2>
      <p>sign in to continue</p>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="enter username"
          />
        </div>
        <div className="field">
          <label>password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="enter password"
          />
        </div>
        {error && <p className="error">{error}</p>}
        <button type="submit">login</button>
      </form>

      <p className="switch">don't have an account? <span onClick={onSignup}>sign up</span></p>

    </div>
  )
}