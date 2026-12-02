
import { useState, useEffect } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Experiences from './components/Experiences'
import { profile, projects, skills } from './data/data'

function App() {

  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode')

    if (savedTheme === 'true') {
      setDarkMode(true)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  return (
    <div className={darkMode ? 'app dark-mode' : 'app'}>

      <Navbar />

      <button
        className="theme-button"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? '☀️ Mode clair' : '🌙 Mode sombre'}
      </button>

      <main>
        <Hero {...profile} />

        <About
          title="À propos de moi"
          description="Je suis Mohamed Jesser Tekiki, étudiant en Génie Logiciel à l'ENICarthage. Je m'intéresse à la programmation, au développement logiciel et à la création d'applications."
        />

        <Skills skills={skills} />
        <Experiences />

        <Projects projects={projects} />

        <Contact />
      </main>

      <Footer name={profile.name} />

    </div>
  )
}

export default App
