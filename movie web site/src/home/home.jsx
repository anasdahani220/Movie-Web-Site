import { useEffect, useState } from "react";
import MovieCard from "../movicard/moviecard";
import {getpopularmovies , searchmovies} from "../api/api"
import '../css/Home.css'
function Home() {

    const [searchquiry , setsearchquiry] = useState('')
    const [movies , setmovies] = useState([])
    const [error , seterror] = useState('')
    const [loading , setloading] = useState(true)
   const handlecherche = async (e) => {
       e.preventDefault()
       if (!searchquiry.trim()) return
       if(loading) return
       setloading(true)
       
        try {
          const searchresults = await searchmovies(searchquiry)
          setmovies(searchresults)
          seterror(null)

        }catch (err) {
           console.log(err)
           seterror('failed to search movies ...')
       }finally {
         setloading(false)
       }
       setsearchquiry("")
   }
   useEffect(() => {
    const loadpopularmovies = async () => {
      try {
        const loadmovies = await getpopularmovies()
        setmovies(loadmovies)
      }catch (err) {
         console.log(err)
         seterror('failed to load movies...')
      } finally {
        setloading(false)
      }
    }
    loadpopularmovies()
   }, [])
    
    const moviescards = () => {
       return movies
       .map((movie)=> <MovieCard movie={movie} key={movie.id}/>)
   }
   
    
    return <div className="home">
        <form className="search-form" onSubmit={handlecherche}>
           <input type="text"
             placeholder="cherche a movie..."
             value={searchquiry}
             onChange={e => setsearchquiry(e.target.value)}
             className="search-input" />
           <input type="submit" value="cherche" className="search-button" />
        </form>
        {error && <div className="error-message">{error}</div> }
        {loading ? <div className="loading">Loaging...</div> : <div className="movies-grid">
            {moviescards()}
         </div>}
         
    </div>

    
  

    

     

    
    
}

export default Home ;