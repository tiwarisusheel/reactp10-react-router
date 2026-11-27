import { Route, Routes } from "react-router"
import Home from "../pages/Home"
import About from "../pages/About"
import Contact from "../pages/Contact"
import Details from "../pages/Details"
import ContactDetails from "../pages/ContactDetails"

const AppRoutes = () => {
  return (
    <div>
        <Routes>
          <Route path="/" element={<Home/>} >
          <Route path="details" element={<Details/>}/>
          </Route>
          <Route path="/about" element={<About/>} />
          <Route path="/Contact" element={<Contact/>} >
          <Route path="contactdetails" element={<ContactDetails/>} />
          </Route>
        </Routes>
    </div>
  )
}

export default AppRoutes