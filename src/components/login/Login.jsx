import { useState } from 'react'
import { fetchFromServer, login, unpackToken } from '../../../apiReaderAuth.js'
import './login.css'

function Login() {
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [authInfo, setAuthInfo] = useState(null)
  const [protectedData, setProtectedData] = useState(null)

  function onChange(event) {
    const { name, value } = event.target
    setCredentials((prev) => ({ ...prev, [name]: value }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setProtectedData(null)

    try {
      await login(credentials)
      const tokenInfo = unpackToken()
      setAuthInfo(tokenInfo)

      const data = await fetchFromServer('/userprotected', {
        method: 'GET',
        includeAuth: true,
      })
      setProtectedData(data)
    } catch (err) {
      setError(err.message || 'Login failed')
      setAuthInfo(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="login-panel">
      <h2>Login</h2>
      <form className="login-form" onSubmit={onSubmit}>
        <label className="login-form__field" htmlFor="username">
          Username
          <input
            autoComplete="username"
            id="username"
            name="username"
            onChange={onChange}
            required
            type="text"
            value={credentials.username}
          />
        </label>

        <label className="login-form__field" htmlFor="password">
          Password
          <input
            autoComplete="current-password"
            id="password"
            name="password"
            onChange={onChange}
            required
            type="password"
            value={credentials.password}
          />
        </label>

        <button className="login-form__button" disabled={loading} type="submit">
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      {error ? <p className="login-form__error">{error}</p> : null}

      {authInfo ? (
        <div className="login-result">
          <h3>Token Info</h3>
          <p>
            <strong>Username:</strong> {authInfo.username ?? 'N/A'}
          </p>
          <p>
            <strong>Roles:</strong> {authInfo.roles?.join(', ') || 'N/A'}
          </p>
        </div>
      ) : null}

      {protectedData ? (
        <div className="login-result">
          <h3>Protected Endpoint Response</h3>
          <pre>{JSON.stringify(protectedData, null, 2)}</pre>
        </div>
      ) : null}
    </section>
  )
}

export default Login
