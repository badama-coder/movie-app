import { SlidersHorizontal } from 'lucide-react';
import { hallIds } from "@/constants/halls";
import { Button } from './ui/button';
import { cn } from "@/lib/utils";

type FilterbyHallsProps = {
  filter:  string;
  handleFilter: (hall:string) => void;
}

export const FilterbyHalls = ({filter, handleFilter}:FilterbyHallsProps) => {
  return (
    <div className='flex gap-3 items-center py-5 border-b border-[#D6D3D1] text-sm font-medium'>
      <SlidersHorizontal className='text-[#737373] size-4 '/>
      <div className="flex gap-2">
        {["all", ...hallIds].map((hall) => {
          const handleGetFilter = () => handleFilter(hall)
          return (
              <Button key={hall} onClick={handleGetFilter} variant={filter === hall ? "default" : "outline"}  className={cn("rounded-full", filter===hall && "bg-primary text-primary-foreground hover:bg-primary/90" )}>
                {hall === "all" ? "All Halls" : `Hall ${hall}`}
                </Button>
          )
        })}
      </div>
    </div>
  )
}
