import { SlidersHorizontal } from 'lucide-react';
import { hallIds } from "@/constants/halls";


export const FilterbyHalls = () => {
  return (
    <div className='flex gap-3 items-center py-5 border-b border-[#D6D3D1] text-sm font-medium'>
      <SlidersHorizontal className='text-[#737373] size-4 '/>
      <div className="flex gap-2">
        <button className='py-1.5 px-3 border border-[#D6D3D1] rounded-full hover:bg-[#D6D3D1]'>All halls</button>
        {hallIds.map((hall)=>(
          <button key={hall} className='py-1.5 px-3 border border-[#D6D3D1] rounded-full hover:bg-[#D6D3D1]'>Hall {hall}</button>
        ))}
      </div>
    </div>
  )
}
