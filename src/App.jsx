import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import Navbar from './components/navbar'
import Hero from './components/hero'
import About from './components/about'
import Skills from './components/skill'
import Projects from './components/project'
import Experience from './components/experience'

function App() {
  
  return (
    <>
      <Navbar/>
      <main className=" bg-[#ffeaf3] min-h-screen">
        <Hero />
        <About />
        <Skills/>
        <Projects/>
        <Experience/>
        
      </main>
    </>
  )
}

export default App;
