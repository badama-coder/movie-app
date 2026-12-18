import { Armchair, ArrowRight, CalendarDays, Star } from "lucide-react";
import Link from "next/link";

type FeaturedScreeningType = {
  image: string;
  title: string;
  rate: number;
  genre: string[];
  description: string;
  id: number;
};

export const FeaturedScreening = ({ image, title, rate, genre, description, id }: FeaturedScreeningType) => {
  return (
    <div className="w-full relative mt-6 mb-4 md:px-12">
      <div className="w-full h-104 md:h-135 relative bg-neutral-950 md:rounded-3xl overflow-hidden">
        <img src={`https://image.tmdb.org/t/p/w500${image}`} alt="" className="w-full h-full object-cover  " />
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-r from-neutral-950/95 via-neutral-950/65 to-neutral-950/20 " />
        <div className="absolute bottom-0 left-0 w-full h-full bg-linear-to-t from-neutral-950 via-transparent to-neutral-950/45" />
        <div className="absolute top-0 left-0 text-white flex flex-col gap-5 p-8 md:p-16 w-2xl pr-29">
          <div className="text-xs font-semibold tracking-widest flex items-center gap-2">
            {" "}
            <div className="border-t-2 w-8 h-0.5 border-[#9F0712]" /> <span>FEATURED SCREENING</span>{" "}
          </div>
          <div className="text-5xl md:text-7xl tracking-tighter font-black w-86 md:w-130">{title}</div>
          <div className="flex gap-3 text-sm items-center">
            <Star className="size-4 fill-white" />
            <span className="font-semibold">{Math.floor(rate * 10) / 10}</span>
            <span className="text-[#52525C]">|</span>
            <span className="text-[#D4D4D8]">{genre.join(" • ")}</span>
          </div>
          <div className="text-[#D4D4D8] text-sm/loose line-clamp-3 ">{description}</div>
          <div className="flex gap-3 items-center mt-5">
            <Link href={`/movie/${id}`} className=" group block">
              <button className="flex gap-2 items-center bg-[#82181A] hover:bg-red-950 cursor-pointer rounded-lg px-5.5 py-3.5 text-sm font-medium">
                <Armchair className="size-4" />
                Get tickets
                <ArrowRight className="size-4" />
              </button>
            </Link>
            <a href="/#display">
              <button className="flex gap-2 items-center border border-[#FFFFFF33] cursor-pointer hover:bg-[#FFFFFF33] rounded-lg px-3 py-3.5 text-sm font-medium">
                <CalendarDays className="size-4" />
                Browse lineup
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
