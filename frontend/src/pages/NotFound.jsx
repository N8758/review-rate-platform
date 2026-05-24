import { Link } from "react-router-dom";

import "./NotFound.css";

function NotFound(){

return(

<div className="notfound-container">

<div className="notfound-card">

<h1 className="error-code">

404

</h1>

<h2>

Page Not Found

</h2>

<p>

Oops! The page you are looking for does not exist.

</p>

<Link
to="/"
className="home-btn"
>

Go Home

</Link>

</div>

</div>

)

}

export default NotFound;