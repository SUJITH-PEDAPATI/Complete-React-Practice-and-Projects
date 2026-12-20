import React, { useState, useContext } from 'react'
import userContext from '../Context/UserContext'

function LoginForm() {
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const {setUser} = useContext(userContext)
  const handleSubmit = (e) => {
    // Prevent the page from refreshing
    e.preventDefault()
    setUser({userName,password})
  }
  return (
    <div>
      <h1>Login</h1>
      <input
        type="text"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder='Username'
      />{" "}
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder='Password'
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default LoginForm