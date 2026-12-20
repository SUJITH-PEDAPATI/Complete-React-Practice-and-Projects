import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Profile from './components/Profile'
import LoginForm from './components/LoginForm'
import UserContextProvider from './Context/UserContextProvider'
function App() {
  const [count, setCount] = useState(0)

  return (
    
    <UserContextProvider>
      <h1>A Tutorial on the Context API</h1>
      <Profile />
      <LoginForm />
    </UserContextProvider>
  )
}

export default App
