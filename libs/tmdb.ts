import { cache } from "react";

export const requestMovieData = async (path: string) => {
   try{
       const apiKey = process.env.TMDB_API_KEY;
       const response = await fetch(`https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}`, {next: { revalidate: 3600}});
       const result = await response.json();
       return result;
    } catch (error) {
        console.log(error)
    }
};

export const getNowPlaying = cache(async () =>{
    const movies = await requestMovieData("now_playing");
    return movies;
})
