import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import NavBar from './components/NavBar'
import Header from './components/Header'
import Prices from './components/Prices'
import News from './components/News'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <main>
        <Prices />
        <News/>
      </main>
    </>
  )
}

export default App
