import { MovieDetail } from "@/app/movie/[id]/MoviePage/MovieDetail";
import { getNowPlaying, requestMovieDetail } from "@/lib/tmdb";
import { notFound } from "next/navigation";
import { getGenreNames } from "@/constants/genres";
import { SeatSection } from "@/app/movie/[id]/MoviePage/SeatSection";

export const instant = false;

const MovieSeatPage = async ({ params }: PageProps<"/movie/[id]">) => {
  const { id } = await params;
  const movies = await getNowPlaying();

  const foundMovie = movies.find((movie) => movie.id === Number(id));

  if (!foundMovie) {
    notFound();
  }
  const movie = await requestMovieDetail<MovieDetail>(foundMovie.id);
  const casts = movie.credits.cast.slice(0, 5).map((cast) => cast.name);

  const genre = getGenreNames(foundMovie.genre_ids);
  console.log({ movie });
  const video = movie.videos.results.find((item) => item.site === "YouTube" && item.type === "Trailer");

  return (
    <div className="w-full flex flex-col items-center mt-22.25">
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
        casts={casts}
        runtime={movie.runtime}
        hasVideo={Boolean(video)}
        videoKey={video ? video.key : ""}
      />
      <SeatSection hall={foundMovie.hall} time={foundMovie.time} movie={foundMovie} />
    </div>
  );
};

export default MovieSeatPage;
