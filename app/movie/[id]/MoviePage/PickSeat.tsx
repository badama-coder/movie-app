import { HALLS } from "@/constants/halls";
import { Span } from "next/dist/trace";
import { EmptySeat } from "./EmptySeat";

type PickseatType = {
  movie: Movie;
  isActive: boolean;
  onToggle: (seatId: string)=>void;
};

export const PickSeat = ({ movie, isActive, onToggle}: PickseatType) => {
  const hall = HALLS[movie.hall] as Hall;
  
  
  if (isActive) {return (
    <div>
      <div className="w-full py-10 flex justify-center border border-neutral-200 rounded-2xl">
        <div className="space-y-2 flex flex-col items-center">
          <div className="w-md flex flex-col items-center mb-10">
            <div className="h-10 w-full border-t-2 border-[#FF6467] rounded-t-full bg-linear-to-b from-[#82181A1A] to-[#82181A00]"></div>
            <div className="text-[#201d1d] tracking-widest text-xs">SCREEN THIS WAY</div>
          </div>

          <div className="w-full flex flex-col gap-2 ">
            {Array.from({ length: hall.rows }, (_, index) => {
              const rowLabel = String.fromCharCode(65 + index);
              const isVIP = hall.vipRows.includes(rowLabel);
              return (
                <div className={`flex w-full text-[#737373] text-xs gap-7 items-center rounded-lg px-4 py-1 ${isVIP? "bg-[#f5ddbb68]": ""}`} key={`row-${index}`}>
                    {rowLabel}
                  
                  <div className="flex gap-2 w-full justify-center">
                    {Array.from({ length: hall.columns }, (_, colIndex) => {
                      const seatId = rowLabel + (colIndex + 1);
                      const isRemoved = hall.removed.includes(seatId);
                      const isAisle = hall.aislesAfter.includes(colIndex+1);
                      const handleToggle = ()=> {
                           onToggle(seatId);}
                      return (
                        <div className="flex" key={`column-${colIndex}`}>
                          <button type="button" onClick={handleToggle} className={`size-8 rounded-t-[10px] rounded-b-sm bg-[#71717B33] cursor-pointer hover:bg-[#1b1b1e33] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${isRemoved ? "hidden" : "block"} ${isAisle? "mr-5" : ""} ${isVIP? "bg-[#FE9A0033] border border-b-3 border-amber-600" : "border-b-3 border-zinc-500"}`}>
                            
                            {colIndex + 1}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                    {rowLabel}
                  
                </div>
              );
            })}
          </div>
        </div>
        
      </div>
      <div className="w-full flex flex-col items-center gap-5 mt-5">
          <div className="flex gap-5 text-xs text-[#737373]">
            <div className="flex gap-2 items-center">
                <div className="size-3 bg-[#71717B4D] rounded "></div>
                <span>Available</span>
            </div>
            <div className="flex gap-2 items-center">
                <div className="size-3 bg-[#171717] rounded"></div>
                <span>Selected</span>
            </div>
            <div className="flex gap-2 items-center">
                <div className="size-3 bg-[#171717] rounded"></div>
                <span>Taken</span>
            </div>
            <div className="flex gap-2 items-center">
                <div className="size-3 bg-[#FE9A0033] rounded border border-amber-600"></div>
                <span>VIP · ₮ 40,000</span>
            </div>
          </div>
              
          <div className="text-[#737373] text-xs">{hall.rows * hall.columns - hall.removed.length} seats · Standard ₮ 20,000 · Select up to 8 · Use arrow keys to move between seats</div>
      </div>
    </div>
  )} else {
    return <div>
      <EmptySeat/>
    </div>
  }

};
