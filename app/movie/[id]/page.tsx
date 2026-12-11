import { getNowPlaying } from "@/libs/tmdb";
import { notFound } from "next/navigation";

export const instant = false;

const MovieSeatPage = async ({ params }: PageProps<"/movie/[id]">) => {
  const { id } = await params;
  const movies = await getNowPlaying();

  const foundMovie = movies.find((movie) => movie.id === Number(id));

  if (!foundMovie) {
    notFound();
  }

  return <div>{foundMovie.original_title}</div>;
};

export default MovieSeatPage;
