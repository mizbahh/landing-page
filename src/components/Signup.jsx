import { useState } from 'react'

export default function Signup({ onSignup, onBack }) {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirm: ''
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.username || !form.email || !form.password || !form.confirm) {
      setError('please fill in all fields')
      return
    }
    if (form.password !== form.confirm) {
      setError('passwords don\'t match')
      return
    }
    if (form.password.length < 4) {
      setError('password needs to be at least 4 characters')
      return
    }
    setError('')
    onSignup(form.name)
  }

  return (
    <div className="card">
      <h2>create account</h2>
      <p>sign up here</p>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>username</label>
          <input
            name="username"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="enter username"
          />
        </div>

        <div className="field">
          <label>email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
          />
        </div>

        <div className="field">
          <label>password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="enter password"
          />
        </div>

        <div className="field">
          <label>confirm password</label>
          <input
            name="confirm"
            type="password"
            value={form.confirm}
            onChange={handleChange}
            placeholder="enter password"
          />
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit">create account</button>
      </form>

      <p className="switch">already have an account? <span onClick={onBack}>sign in</span></p>
    </div>
  )
}