import { useState } from 'react'
import './App.css'
import HeroSection from './HeroSection'
import Feature from './Feature'
import UseCase from './UseCase'
import Price from './Price'
import Footer from './Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HeroSection />
      <Feature />
      <UseCase />
      <Price />
      <Footer />
    </>
  )
}

export default App
