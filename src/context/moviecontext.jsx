import { createContext , useContext , useState , useEffect } from "react";

const MovieContext = createContext()

export const usemoviecontext = () => useContext(MovieContext)

export const MovieProvider = ({children}) => {
    const [favorites , setfavorites] = useState([])

    useEffect(() => {
        const stordFav = localStorage.getItem('favorites')

        if(stordFav) setfavorites(JSON.parse(stordFav))
    },[])
    
    useEffect(() => {
        localStorage.setItem(favorites , JSON.stringify(favorites))
    },[favorites])

    const addtofavorites = (movie) => {
        setfavorites(prev => [...prev , movie])
    }
    const removefromfavorites = (movieID) => {
        setfavorites(prev => prev.filter(movie => movie.id !== movieID))
    }
    const isfavorite = (movieID) => {
        return favorites.some(movie => movie.id === movieID)
    }

    const value = {
       favorites ,
       addtofavorites ,
       removefromfavorites,
       isfavorite
    }
    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}