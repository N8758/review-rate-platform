import { Link } from "react-router-dom";

import "./Navbar.css";

function Navbar() {

return (

<nav className="navbar">

<h2 className="logo">

Review <span>& Rate</span>

</h2>

<div className="nav-links">

<Link
to="/"
className="nav-link"
>

Home

</Link>

<Link
to="/login"
className="nav-link"
>

Login

</Link>

<Link
to="/signup"
className="nav-link signup-btn"
>

Signup

</Link>

</div>

</nav>

)

}

export default Navbar;