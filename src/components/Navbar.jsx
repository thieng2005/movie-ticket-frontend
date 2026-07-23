import { Link } from "react-router-dom";

function Navbar(){

return(

<nav className="navbar navbar-expand-lg navbar-dark bg-dark">

<div className="container">

<Link className="navbar-brand fw-bold" to="/">

🎬 Movie Ticket

</Link>

<ul className="navbar-nav ms-auto">

<li className="nav-item">

<Link className="nav-link" to="/">

Home

</Link>

</li>

<li className="nav-item">

<Link className="nav-link" to="/movies">

Movies

</Link>

</li>

<li className="nav-item">

<a className="nav-link">

Login

</a>

</li>

</ul>

</div>

</nav>

);

}

export default Navbar;