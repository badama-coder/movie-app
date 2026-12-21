"use client"
import { useState } from "react";


export const usePicker = () => {

    const [selectedSeat, setSelectedSeat] = useState<string[]>([]);
const handleToggle = (seatId: string) => {
    setSelectedSeat((current)=> current.includes(seatId) ? current.filter((id)=> id!==seatId) : [...current, seatId])
};
return {handleToggle, selectedSeat}

}