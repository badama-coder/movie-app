import { getNowPlaying} from "@/libs/tmdb";
import {FeaturedScreening} from "@/components/FeaturedScreening";
import {DisplayMovies} from "@/components/DisplayMovies";

const HomePage = async () => {
  const movies = await getNowPlaying();
 

  return (
    <div>
      <FeaturedScreening />
      <DisplayMovies />
    </div>
  )
}

export default HomePage