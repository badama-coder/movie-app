import {SearchPart} from "./SearchPart";
import {FilterbyHalls} from "./FilterbyHalls";
import { MovieCard } from "./MovieCard";
import { getNowPlaying } from "@/libs/tmdb";



export const DisplayMovies = async () => {
  const movies = await getNowPlaying();
  
  return (
    <div className="px-5 md:px-10 w-full ">
      <SearchPart />
      <FilterbyHalls/>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 py-6">
      {movies.map((movie) => (
        <MovieCard 
        key={movie.id} 
        id={movie.id}
        title={movie.title} 
        hall={movie.hall}  
        voteAverage={movie.vote_average}
        time={movie.time}
        posterPath={movie.poster_path}
        genreIds={movie.genre_ids}
        />
      ))  }
      
      </div>
    </div>
  )
}
