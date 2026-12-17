import { getNowPlaying, requestMovieDetail } from "@/lib/tmdb";
import { FeaturedScreening } from "@/components/FeaturedScreening";
import { DisplayMovies } from "@/components/DisplayMovies";
import { getGenreNames } from "@/constants/genres";

const HomePage = async () => {
  const movies = await getNowPlaying();
  const featuredMovie = movies[0];
  const genre = getGenreNames(featuredMovie.genre_ids);

  const movi = await requestMovieDetail(11);
  console.log(movi)

  return (
    <div className="max-w-7xl w-full mt-22.25">
      <FeaturedScreening image={featuredMovie.backdrop_path} title={featuredMovie.title} rate={featuredMovie.vote_average} genre={genre} description={featuredMovie.overview} />
      <DisplayMovies movies={movies} />
    </div>
  );
};

export default HomePage;
