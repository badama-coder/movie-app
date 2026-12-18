"use client";
import { SearchPart } from "./SearchPart";
import { FilterbyHalls } from "./FilterbyHalls";
import { MovieCard } from "./MovieCard";
import { useFilter } from "@/app/_hooks/useFilter";
import { NoMovies } from "./NoMovies";

type DisplayMoviesTypes = {
  movies: Movie[];
};

export const DisplayMovies = ({ movies }: DisplayMoviesTypes) => {
  const { handleChange, searchQuery, filter, handleFilter, filtered, clearFilters } = useFilter({ movies });
  const count = filtered.length;
  return (
    <div id="display" className="px-5 md:px-10 w-full ">
      <SearchPart handleChange={handleChange} searchQuery={searchQuery} count={count} />
      <FilterbyHalls filter={filter} handleFilter={handleFilter} />
      {count === 0 ? (
        <NoMovies clearFilters={clearFilters} />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 py-6">
          {filtered.map((movie) => (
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
          ))}
        </div>
      )}
    </div>
  );
};
