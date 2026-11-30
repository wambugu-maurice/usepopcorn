import { useEffect, useState } from "react"


export function useMovie(selectedId){
    const [movie, setMovie] = useState({})
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")

    
      const KEY = "f84fc31d";
    
    
      useEffect(function(){
        async function getMovieDetails(){
    try {
      setIsLoading(true)
      setError("")
    
      const response = await fetch(`http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`)
    
      const data = await response.json()
      console.log(data)
      setMovie(data)
    } catch (err) {
      console.error(err.message)
      setError(err.message)
    } finally{
      setIsLoading(false)
    }
        }
    
        getMovieDetails()
      },[selectedId])

      return{movie,isLoading,error}
}