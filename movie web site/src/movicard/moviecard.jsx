import { usemoviecontext } from "../context/moviecontext"
import "../css/MovieCard.css"

function MovieCard({movie}) {
    const {addtofavorites , removefromfavorites , isfavorite} = usemoviecontext()
    const favorite = isfavorite(movie.id)
    function onfavoriteclick (e) {
        
        e.preventDefault()
        console.log("Favorite button clicked!");
        if (favorite) removefromfavorites(movie.id)
        else addtofavorites(movie)
    }
    return <div className="movie-card">
        <div className="movie-poster">
            <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
            <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onfavoriteclick}>♥</button>
            <div className="movie-overlay">
                
            </div>
        </div>
        <div className="movie-info">
            <h3>{movie.title}</h3>
            <p>{movie.release_date}</p>
        </div>
        
    </div>
}

export default MovieCard ;