import { About } from "./components/About"
import { Contact } from "./components/Contact"
import { Feedback } from "./components/Feedback"
import { Footer } from "./components/Footer"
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
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

export default App
