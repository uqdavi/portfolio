import Contact from "./sections/Contact"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import About from "./sections/About"
import Education from "./sections/Education"
import Hero from "./sections/Hero"
import Projects from "./sections/Projects"
import Skills from "./sections/Skills"

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar/>

      <main>
        <Hero/>
        <About/>
        <Skills/>
        <Projects/>
        <Education/>
        <Contact/>
      </main>
      <Footer/>
    </div>
  )
}

export default App
