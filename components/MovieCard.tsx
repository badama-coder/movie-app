import Link from "next/link";

type MovieCardProps = {
  id: number;
  title: string;
  hall: string;
  time: string;
  posterPath: string;
  voteAverage: number;
  genreIds: number[];
};

export const MovieCard = ({ id, title, hall, time, posterPath, voteAverage, genreIds }: MovieCardProps) => {
  return (
    <Link href={`/movie/${id}`}>
      <div>
        <div>
          <img src={posterPath} alt={title} />
          <p>Hall {hall}</p>
          <p>{voteAverage}</p>
        </div>
        <div>
          <h3>{title}</h3>
          <p>Genres: {genreIds .join(", ")}</p>
        </div>
        <div>
          <p>Time: {time}</p>
        </div>  
        
      </div>
    </Link>
  )
}
