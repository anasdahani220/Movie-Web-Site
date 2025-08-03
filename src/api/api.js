const Api_Key = 'eca70b6d36595899a201e29baccd8874'
const Base_Url = 'https://api.themoviedb.org/3'

export const getpopularmovies = async () => {
    const response = await fetch(`${Base_Url}/movie/popular?api_key=${Api_Key}`)
    const data = await response.json()
    return data.results
}

export const searchmovies = async (query) => {
    const response = await fetch(`${Base_Url}/search/movie?api_key=${Api_Key}&query=${encodeURIComponent(query)}`)
    const data = await response.json()
    return data.results
}