import { getNowPlaying} from "@/libs/tmdb";
import {FeaturedScreening} from "@/components/FeaturedScreening";
import {DisplayMovies} from "@/components/DisplayMovies";

const HomePage = async () => {
  const movies = await getNowPlaying();
  const featuredMovie = movies[0];


  return (
    <div className="max-w-7xl px-8">
      <FeaturedScreening 
      image={featuredMovie.backdrop_path}
      title={featuredMovie.title}
      rate={featuredMovie.vote_average}
      genre={featuredMovie.genre_ids}
      description={featuredMovie.overview}
      />
      <DisplayMovies />
    </div>
  )
}

export default HomePage