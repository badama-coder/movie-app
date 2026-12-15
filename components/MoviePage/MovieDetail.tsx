import { Armchair, ArrowLeft, ArrowRight, Calendar, CalendarDays, Star } from "lucide-react";
import Link from "next/link";

type MovieDetailType = {
id: number;
  title: string;
  hall: string;
  time: string;
  posterPath: string;
  backDrop: string;
  voteAverage: number;
  genre: string[];
  description: string;
}


export const MovieDetail = ({id, title, hall, time, posterPath, backDrop, voteAverage, genre, description}: MovieDetailType) => {
  return (
    <div className="w-full relative h-135 bg-black">
        <img src={`https://image.tmdb.org/t/p/w500${backDrop}`} alt="" className="w-full h-full object-cover  " />
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-r from-neutral-950/95 via-neutral-950/65 to-neutral-950/20 " />
        <div className="absolute bottom-0 left-0 w-full h-full bg-linear-to-t from-neutral-950 via-transparent to-neutral-950/45" />
        <div className="absolute top-0 left-0 text-white flex flex-col justify-between w-full h-full py-10 px-8">
            <Link href={`/`} className="flex gap-2 text-[#bab2b2] text-xs hover:text-white"> <ArrowLeft className="size-4"/> Back to movies</Link>
            <div className="flex items-end gap-10">
                <img src={`https://image.tmdb.org/t/p/w500${posterPath}`} alt="" className="h-70 w-44 object-cover rounded-2xl hidden md:block"/>
                <div className=" flex flex-col gap-5 w-2xl">
                    <div className="bg-[#00000099] border border-[#FFFFFF33] rounded-full text-white text-xs font-semibold tracking-widest px-2 py-1 w-fit"> HALL {hall}</div>
                    <div className="text-4xl md:text-6xl tracking-tighter font-black w-80 md:w-100">{title}</div>
                    <div className="flex gap-3 text-sm items-center">
                        <Star className="size-4 fill-white"/>
                        <span className="font-semibold">{Math.floor(voteAverage*10)/10}</span>
                        <span className="text-[#52525C]">|</span>
                        <span className="text-[#D4D4D8]">{genre.join(" • ")}</span>
                    </div>
                    <div className="text-[#D4D4D8] text-sm/loose ">{description}</div>
                    <div className="flex gap-3 items-center text-xs ">
                        <span>Starring</span>
                    </div>
                    <button className="w-fit flex gap-2 text-sm items-center bg-[#00000099] border border-[#FFFFFF33] rounded-full px-2 py-1"> <Calendar className="size-4"/> Watch trailer</button>
                </div>
            </div>
        </div>
    </div>
  )
}
