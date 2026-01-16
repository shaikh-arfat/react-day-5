import {Link} from "react-router-dom";

const Navbar=()=>{
    return(
        <>

    
        <nav className="navbar navbar-expand-sm bg-dark navbar-dark">
  <div className="container-fluid">
    <Link className="navbar-brand" >Logo</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#collapsibleNavbar">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="collapsibleNavbar">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link className="nav-link" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Contact">Contact Us</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link"  to="/Blogs">Blogs</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link"  to="/About">About Us</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Login">Login</Link>
        </li>

         {/* THIS IS SECOND LINK  */}

         <li className="nav-item dropdown">
  <Link className="nav-link dropdown-toggle"  role="button" data-bs-toggle="dropdown">Student</Link>
  <ul className="dropdown-menu">
    <li><Link className="dropdown-item" to="/Student/Register">Register</Link></li>
    <li><Link className="dropdown-item" to="/Student/Update">Update</Link></li>
    <li><Link className="dropdown-item" to="/Student/Delete">Delete</Link></li>
    <li><Link className="dropdown-item" to="/Student/View">View</Link></li>
  </ul>
</li>

      </ul>
    </div>
  </div>
</nav>


        </>
    )
}

export default Navbar;