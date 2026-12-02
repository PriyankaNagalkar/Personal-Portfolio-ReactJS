
import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import AOS from 'aos'
import 'aos/dist/aos.css'

import HeroSection from './components/HeroSection'
import Education from './components/Education'
import Certification from './components/Certification'
import AboutSection from './components/AboutSecton'
import Project from './components/Project'
import Contact from './components/Contact'
import TechnicalSkills from './components/TechnicalSkills'
import Experience from './components/Experience'

function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: false,
            offset: 100
        })
    }, [])

    return (
        <div className="bg-[#111827] min-h-screen">

            {/* Header */}
            <Header
                isMenuOpen={isMenuOpen}
                setIsMenuOpen={setIsMenuOpen}
            />

            {/* Main Portfolio Content */}
            <main>
                <HeroSection />
                <AboutSection />
                <TechnicalSkills />
                <Experience />
                <Project />
                <Education />
                <Certification />
                <Contact />
            </main>

        </div>
    )
}

export default App
