import { addDays } from 'date-fns'
import { PickSeat } from './PickSeat';
import { StepTitle } from './StepTitle';
import { SelectionShow } from './SelectionShow';
import { DaysTimePicker } from './DaysTimePicker';
import { useEffect, useState } from "react";

type SeatSectionProps = {
    hall: string;
}

export const SeatSection = ({hall}:SeatSectionProps) => {
    const [day, setDay] = useState(null)

  return (
    <div className='w-full px-8 py-12 max-w-7xl'>
        <StepTitle step="01" title="Pick your moment" detail="Asia/Ulaanbaatar"/>
        <div>
            
        </div>
        <DaysTimePicker />
        <div className='flex gap-8'>
            <div className='flex-1'>
                <StepTitle step="02" title="Find your favorite seat" detail={hall}/>
                <PickSeat/>
            </div>
            <SelectionShow/>
        </div>
    </div>
  )
}
