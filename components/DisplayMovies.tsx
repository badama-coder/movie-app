import {SearchPart} from "./SearchPart";
import {FilterbyHalls} from "./FilterbyHalls";
import { MovieCard } from "./MovieCard";



export const DisplayMovies = () => {
  return (
    <div>
      <SearchPart />
      <FilterbyHalls />
      <MovieCard/>
    </div>
  )
}
