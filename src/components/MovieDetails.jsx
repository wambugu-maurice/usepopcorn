import {  useEffect, useState } from "react"
import Loader from "./Loader"
import ErrorMessage from "./ErrorMessage"
import StarRating from "./StarRating"
import { useMovie } from "../hooks/useMovie"

function MovieDetails({selectedId,onCloseMovie, onAddWatched, watched}) {
  const{movie,isLoading,error} = useMovie(selectedId)
const [userRating, setUserRating] = useState("")

const isWatched = watched.map((movie)=>movie.imdbID).includes(selectedId)

const watchedUserRating = watched.find((movie)=> movie.imdbID === selectedId)?.userRating

const {
Title: title,
Year: year,
Poster: poster,
Runtime: runtime,
imdbRating,
Plot:plot,
Released:released,
Actors: actors,
Director: director,
Genre: genre
} =movie

function handleAdd(){
  const newWatchedMovie = {
    imdbID: selectedId,
    title,
    year,
    poster,
    imdbRating: Number(imdbRating),
    runtime:Number(runtime.split(" ").at(0)),
    userRating,
    ...movie
  }

  onAddWatched(newWatchedMovie);
  onCloseMovie()
}

useEffect(()=>{
  function callback(e){
    if(e.code ==== "Escape"){
      onCloseMovie()
    }

    document.addEventListener("keydown", callback)
    return ()=>  document.addEventListener("keydown", callback)
  }
}, [onCloseMovie])

useEffect(()=>{
  if(!title) return
  document.title = `Movie | ${title}`

  return ()=> document.title = 'usepopcorn'
},[title])


  return (
    <div className="details">
      { isLoading && !error ? <Loader/> :
      !isLoading && error ? <ErrorMessage errorMessage={error}/> :
        <>
        
      <header>
        <button onClick={onCloseMovie} className="btn-back">&larr;</button>
        <img src={poster} alt={title} />
        <div className="details-overview">
          <h2>{title}</h2>
          <p>{released} &bull; {runtime}</p>
          <p>{genre}</p>
          <p><span>⭐</span>{imdbRating} IMDb rating</p>
        </div>
      </header>
      <section>
        <div className="rating">
          {
            !isWatched ?
            <>
              <StarRating maxRating={10} onSetRating={setUserRating}  size={24}/>
              {
                userRating > 0 &&  <button className="btn-add" onClick={handleAdd}>+ Add to list</button>
              }
            </>:
            <p>You rated with movie {watchedUserRating} <span>⭐</span></p>
          }
        </div>
        <p><em>{plot}</em></p>
        <p>Starring {actors}</p>
        <p>Directed by {director}</p>
      </section>
        </>
      }
    </div>
  )
}

export default MovieDetails