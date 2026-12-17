import { Armchair, ArrowRight } from 'lucide-react'
import React from 'react'

export const SelectionShow = () => {
  return (
    <div className='hidden h-84 w-75 border border-neutral-200 rounded-2xl p-6 lg:flex lg:flex-col lg:gap-5'>
      <div className='flex gap-2 text-sm font-semibold items-center'>
        <Armchair className='size-4 text-[#FB2C36]'/>
        <span>Your selection</span>
      </div>
      <div className='text-[#737373] text-sm'>date and time hall</div>
      <div className='text-[#737373] text-sm'>Your perfect seats are waiting.</div>
      <div className='flex justify-between items-center border-t border-neutral-200 pt-4'>
        <div className='text-[#737373] text-sm'>0 seats</div>
        <div className='text-2xl font-bold'>₮ 0</div>
      </div>
      <button className='flex gap-2 text-sm bg-black text-white rounded-xl py-4 justify-center'>Continue <ArrowRight className='size-5'/></button>
      <div className='text-[#737373] text-[10px]'>Seats are reserved when you confirm your booking.</div>
    </div>
  )
}
  