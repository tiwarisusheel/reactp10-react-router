import { NavLink, Outlet, useNavigate } from 'react-router'

const Contact = () => {
  const navigate = useNavigate();
  return (
    <div>
      Contact
      <br />
     <button onClick={()=> navigate("/contact/contactdetails")}>Show the contact Details by button</button>
     <br />
     <NavLink to={"/contact/contactdetails"} >Show the Contact Details</NavLink>
     <Outlet />
    </div>
  )
}

export default Contact