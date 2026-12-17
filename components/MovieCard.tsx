import { getGenreNames } from "@/constants/genres";
import { Clock, Star } from "lucide-react";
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
  const genre = getGenreNames(genreIds)

  return (
    <Link href={`/movie/${id}`} className="group block" >
      <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm transition hover:border hover:border-black hover:shadow-xl duration-400">
        <div className="relative h-80 w-full overflow-hidden">
          <img src={`https://image.tmdb.org/t/p/w500${posterPath}`} alt="" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-400"/>
          <div className="absolute bottom-0 left-0 w-full h-full bg-linear-to-t from-neutral-900 via-transparent to-neutral-900/25" />
          <p className="absolute top-3 left-3 bg-[#00000099] border border-[#FFFFFF33] rounded-full text-white text-xs font-semibold tracking-widest px-2 py-1">HALL {hall}</p>
          
          <p className="absolute bottom-4 left-4 text-white flex gap-1 text-xs items-center"><Star className="size-3 fill-white"/> {Math.floor(voteAverage * 10)/10}</p>
        </div>
        <div className="px-3 h-38 flex justify-between flex-col">
          <div className="flex flex-col gap-1 py-3">
            <h3 className="text-[16px] font-semibold line-clamp-2">{title}</h3>
            <p className="text-[#737373] text-xs">{genre.join(" • ")}</p>
          </div>
          <div className="flex gap-2 items-center text-[#737373] text-xs py-3.5 border-t border-dashed border-[#ddd6d6]">
            <Clock className="size-4"/>
            <p>Daily · {time}</p>
          </div>  
        
        </div>
      </div>
    </Link>
  )
}
