import { useState } from "react";
import movies from "../data/movies";
import MovieCard from "../components/MovieCard";

function Movies(){

const [search,setSearch]=useState("");

const filteredMovies = movies.filter(movie=>

movie.title.toLowerCase().includes(search.toLowerCase())

);

return(

<div className="container mt-5">

<h2 className="mb-4">

🎬 Movies

</h2>

<input

type="text"

className="form-control mb-4"

placeholder="Search movie..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>

<div className="row">

{

filteredMovies.map(movie=>(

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

export default Movies;