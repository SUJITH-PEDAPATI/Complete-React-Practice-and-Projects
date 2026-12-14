import { useCallback, useState, useEffect, useRef } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [length,setLength] = useState(0)
  const [numberAllowed,setNumberAllowed] = useState(false);
  const [charAllowed,setCharAllowed] = useState(false)
  const [password,setPassword] = useState('')
  const passwordRef = useRef(null)
  const generatePassord = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "1234567890"
    if (charAllowed) str += "!@#$%^&*()_+"
    for (let i = 1; i <= length; i ++){
      const char = Math.floor(Math.random()*str.length + 1)
      pass += str.charAt(char)
    }
    setPassword(pass)
  },[length,numberAllowed,charAllowed,password])

  const copyPasswordToClipboard = () => {
    window.navigator.clipboard.writeText(password)
    passwordRef.current?.select()
  }
  useEffect(() => {
    generatePassord()
  },[length,numberAllowed,charAllowed])
  return (
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-gray-400'>
      <h1 className='text-white text-center my-3'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        <input type="text" value = {password} className='outline-none w-full py-1 px-3 bg-white' placeholder='Password' readOnly/>
        <button className='outline-none bg-blue-700 text-amber-50 px-3 py-0.5 shrink-0 cursor-pointer' onClick={copyPasswordToClipboard}ref = {passwordRef}>Copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="range" min={6} max={100} value={length} name="" id="" className='cursor-pointer' onChange={(e) => setLength(e.target.value)}/>
          <label htmlFor="length">Length: {length}</label>
        </div>
        <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" name="" id="" defaultChecked = {numberAllowed} onChange={(e) => {
            setNumberAllowed((prev) => !prev)
          }}/>
          <label htmlFor="number">Numbers</label>
        </div>
        </div>
        <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" name="" id="" defaultChecked = {charAllowed} onChange={(e) => {
            setCharAllowed((prev) => !prev)
          }}/>
          <label htmlFor="charInput">Characters</label>
        </div>
        </div>
      </div>
    </div>
  )
}

export default App
 