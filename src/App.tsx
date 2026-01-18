import { About } from "./components/About"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { Projects } from "./components/Projects"

function App() {

  return (
    <div className="font-sans" >
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
      </main>
    </div>
  )
}

export default App
