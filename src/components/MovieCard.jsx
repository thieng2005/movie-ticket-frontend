function MovieCard({movie}){

return(

<div className="col-lg-3 col-md-4 col-sm-6 mb-4">

<div className="card movie-card h-100">

<img

src={movie.image}

className="card-img-top"

alt={movie.title}

/>

<div className="card-body">

<h5>{movie.title}</h5>

<p>

Genre :

<b>

{movie.genre}

</b>

</p>

<p>

⭐ {movie.rating}

</p>

<button className="btn btn-danger w-100">

Book Ticket

</button>

</div>

</div>

</div>

);

}

export default MovieCard;