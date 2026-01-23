import { About } from "./components/About"
import { Contact } from "./components/Contact"
import { Feedback } from "./components/Feedback"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { Projects } from "./components/Projects"

function App() {

  return (
    <div className="font-sans">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Feedback />
        <Contact/>
      </main>
    </div>
  )
}

export default App
