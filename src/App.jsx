import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import FirstPage from './components/firstPage'
import SecondPage from './components/SecondPage'
import ThirdPage from './components/ThirdPage'
import FourthPage from './components/fourthpage'

function App() {
  

  return (
    <div>
      <Navbar/> 
      <FirstPage/>
      <SecondPage/>
      <ThirdPage/>
      <FourthPage/>
    </div>
  )
}

export default App
