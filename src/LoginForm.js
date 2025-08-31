import React, { useState } from "react"

function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [submitted, setSubmitted] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(email)
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
      {submitted && <p>Welcome, {submitted}</p>}
    </div>
  )
}

export default LoginForm
