import movies from "../data/movies";
import MovieCard from "../components/MovieCard";

function Home(){

return(

<div className="container mt-5">

<div className="hero text-center">

<h1>

Book Your Favorite Movies

</h1>

<p>

Simple Front-end Project

</p>

<button className="btn btn-danger">

Browse Movies

</button>

</div>

<hr/>

<h2>

Now Showing

</h2>

<div className="row">

{

movies.map(movie=>(

<MovieCard

key={movie.id}

movie={movie}

/>

))

}

</div>

</div>

);

}

export default Home;