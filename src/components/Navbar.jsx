import { NavLink } from "react-router"

const Navbar = () => {
  return (
      <nav className="flex justify-between items-center p-5 bg-amber-500">
        <h1>Logo</h1>
        <div className="flex justify-between items-center gap-10">
          {/* <p onClick={()=>setToggle("home")}>Home</p>
          <p onClick={()=>setToggle("about")}>About</p>
          <p onClick={()=>setToggle("contact")}>Contact</p> */}
          <NavLink to={"/"}>Home</NavLink>
          <NavLink to={"/about"}>About</NavLink>
          <NavLink to={"contact"}>Contact</NavLink>
        </div>
        <button>Login</button>
      </nav>
  )
}

export default Navbar