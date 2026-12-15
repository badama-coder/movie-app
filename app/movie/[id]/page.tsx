import { MovieDetail } from "@/components/MoviePage/MovieDetail";
import { getNowPlaying } from "@/libs/tmdb";
import { notFound } from "next/navigation";
import { getGenreNames } from "@/constants/genres";
import { SeatSection } from "@/components/MoviePage/SeatSection";

export const instant = false;

const MovieSeatPage = async ({ params }: PageProps<"/movie/[id]">) => {
  const { id } = await params;
  const movies = await getNowPlaying();

  const foundMovie = movies.find((movie) => movie.id === Number(id));

  if (!foundMovie) {
    notFound();
  }

    const genre = getGenreNames(foundMovie.genre_ids)

  return <div className="w-full flex flex-col items-center">
      <MovieDetail
          key={foundMovie.id} 
          id={foundMovie.id}
          title={foundMovie.title} 
          hall={foundMovie.hall}  
          voteAverage={foundMovie.vote_average}
          time={foundMovie.time}
          posterPath={foundMovie.poster_path}
          backDrop={foundMovie.backdrop_path}
          genre={genre}
          description={foundMovie.overview}
          
      />
      <SeatSection
        hall={foundMovie.hall}
        time={foundMovie.time}
      />
    </div>;
};

export default MovieSeatPage;
