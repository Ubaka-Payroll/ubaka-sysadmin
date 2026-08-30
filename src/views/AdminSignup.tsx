import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo'
import { Alert } from '../components/ui'
import { adminSignup } from '../services/api'
import { extractErrorMessage } from '../lib/format'

const AdminSignup: React.FC = () => {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const data = await adminSignup(fullName.trim(), email.trim(), password)
      localStorage.setItem('sysadmin_token', data.token)
      navigate('/', { replace: true })
    } catch (err: unknown) {
      setError(extractErrorMessage(err, 'Could not create account'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-brand">
          <Logo className="auth-brand__logo" />
          <div className="auth-brand__wordmark">UBAKA</div>
          <p className="auth-brand__tag">System Admin</p>
        </div>

        <h1 className="auth-title">Create System Admin account</h1>
        <p className="auth-subtitle">
          Only emails on the sysadmin allowlist can create an account here.
        </p>

        {error && <Alert variant="error" message={error} onDismiss={() => setError(null)} />}

        <form className="auth-form" onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              minLength={10}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <p className="field-hint">At least 10 characters.</p>
          </div>
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {busy ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}

export default AdminSignup
