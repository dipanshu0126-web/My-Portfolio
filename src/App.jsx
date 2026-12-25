import './App.css'
import { Analytics } from "@vercel/analytics/react"
import Home from './Home/Home.jsx'
import AboutMe from "./AboutMe/AboueMe.jsx"
import Skills from "./Skills/Skills.jsx"
import Projects from "./Projects/Projects.jsx"
import Experience from "./Experience/Experience.jsx"

function App() {
  return (
    <>
    <Analytics/>
    <Home />
    <AboutMe />
    <Skills />
    <Projects />
    <Experience />
    {/* <Contact /> */}
    </>
  )
}

export default App