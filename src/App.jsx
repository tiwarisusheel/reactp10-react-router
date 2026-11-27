import Navbar from "./components/Navbar"
import AppRoutes from "./routes/AppRoutes"

const App = () => {
  // const [toggle, setToggle] = useState("home");

  return (
    <div className="h-screen">
        <Navbar/>
        <AppRoutes/>
     
      {/* {
        toggle === "home" && <Home/>
      }
      {
        toggle === "about" && <About/>
      }
      {
        toggle === "contact" && <Contact/>
      } */}
    </div>
  )
}

export default App