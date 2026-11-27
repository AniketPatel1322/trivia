import Home from "./Pages/Home"
import About from "./Pages/About"
import Contact from "./Pages/Contact"
import Projects from "./Pages/Projects"
import Nav from "./Components/Nav"

const App = () => {
  return (
    <div className="min-h-screen">
      <Nav/>
      <main>
        <Home/>
        <About/>
        <Projects/>
        <Contact/>
      </main>
    </div>
  )
}

export default App
