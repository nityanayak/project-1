import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './components/Navigation.jsx'
import Navigation from './components/Navigation.jsx'
import Hero from './components/Hero.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navigation />
     <Hero />
    </>
  )
}

export default App
