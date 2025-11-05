import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Home from './components/Home'
import Register from './components/Register'
import { Route, Routes } from 'react-router-dom'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Register/>
      <Login/>
      <Routes>
        <Route path="/home" element={<Home/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
      </Routes>
    </>
  )
}

export default App
