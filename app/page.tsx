import { getNowPlaying, requestMovieData } from "@/libs/tmdb";

const HomePage = async () => {
  const movies = await getNowPlaying();
  console.log(movies)

  return (
    <div>HomePage</div>
  )
}

export default HomePage