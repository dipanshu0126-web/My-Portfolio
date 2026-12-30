import './App.css'

import Header from './Home/Header.jsx'
import Home from './Home/Home.jsx'
import AboutMe from "./AboutMe/AboutMe.jsx"
import Skills from "./Skills/Skills.jsx"
import Projects from "./Projects/Projects.jsx"
import Experience from "./Experience/Experience.jsx"
import Contact from "./Contact/Contact.jsx"
import NetworkBackground from "./NetworkBackground/NetworkBackground.jsx";
import ScrollProgress from "./components/ScrollProgress";

function App() {
  return (
    <>
    <ScrollProgress />
    <Header />
    <NetworkBackground />
    <Home />
    <AboutMe />
    <Skills />
    <Projects />
    <Experience />
    <Contact />
    </>
  )
}

export default App