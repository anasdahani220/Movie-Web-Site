import { usemoviecontext } from '../context/moviecontext';
import '../css/Favorites.css';
import MovieCard from '../movicard/moviecard';
function Favorites() {
    const {favorites} = usemoviecontext() 
    if (favorites) {
        return (
        <div className="movies-grid">
            {favorites
            .map((movie) => <MovieCard movie={movie} key={movie.id}/>)}
         </div>
        )
    }

    return (<div className="favorites">
        <div className="favorites-empty">
            <h2>No Favorites Yet</h2>
            <p>Start Adding Movies to Your Favourites</p>
        </div>
      </div>
    );
      
}

export default Favorites ;