import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { Route, Router, Routes } from 'react-router-dom'
import Home from './page/Home'
import Card from './components/Card'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
     <Navbar/>

    </div>
     <div>
      <Routes>
        <Route path='/' element={<Home/>}/>,
         <Route path='/Room' element={<Card/>}/>
      </Routes>
     </div>
    </>
  )
}

export default App
