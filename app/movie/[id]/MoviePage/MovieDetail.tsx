import { Armchair, ArrowLeft, ArrowRight, Calendar, CalendarDays, Clock, Star } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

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
  casts: string[];
  runtime: number;
  videoKey: string;
  hasVideo: boolean;
}


export const MovieDetail = ({id, title, hall, time, posterPath, backDrop, voteAverage, genre, description, casts, runtime, videoKey, hasVideo}: MovieDetailType) => {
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
                    <div className="text-4xl md:text-6xl tracking-tighter font-black w-80 md:w-110">{title}</div>
                    <div className="flex gap-3 text-sm items-center text-[#D4D4D8]">
                        <Star className="size-4 fill-white"/>
                        <span className="font-semibold">{Math.floor(voteAverage*10)/10}</span>
                        <span className="text-[#52525C]">|</span>
                        <Clock className="size-4 "/>
                        <span>{runtime} min</span>
                        <span className="text-[#52525C]">|</span>
                        <span className="">{genre.join(" • ")}</span>
                    </div>
                    <div className="text-[#D4D4D8] text-sm/loose ">{description}</div>
                    <div className="flex gap-3 items-center text-xs ">
                        <span className="">Starring</span>
                        <span className="text-[#9F9FA9]">
                            {casts.join(" • ")}
                        </span>
                    </div>
                    {hasVideo? <Dialog>
                        <DialogTrigger render={<Button variant="outline" className="bg-[#00000099] border border-[#FFFFFF33] w-32"> <Calendar className="size-4"/> Watch trailer</Button>} />
                        
                        <DialogContent className="w-5xl max-w-5xl p-4 sm:p-6 ">
                            <DialogHeader className="font-bold text-lg">{title} • Official trailer</DialogHeader>
                            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">

                                <iframe
                                    className=" w-full h-full rounded-lg"
                                    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoKey)}`}
                                    title={`${title} trailer`}
                                    allow="autoplay; encrypted-media; picture-in-picture"
                                    allowFullScreen
                                    />
                                
                            </div>
                        </DialogContent>
                    </Dialog> : "" }
                    
                </div>
            </div>
        </div>
    </div>
  )
}
