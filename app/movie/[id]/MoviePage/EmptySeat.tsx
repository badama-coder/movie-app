import { Armchair } from 'lucide-react'
import React from 'react'

export const EmptySeat = () => {
  return (
    <div className="w-full h-72 border border-dashed border-[#E5E5E5] flex flex-col gap-2 rounded-xl mt-6 mb-10 justify-center items-center">
            <Armchair className='text-[#737373] size-8'/>
            <span className="text-lg font-semibold">First, choose your showtime.</span>
            <span className="text-sm text-[#737373]">Then make yourself comfortable.</span>
            
       
    </div>
  )
}
