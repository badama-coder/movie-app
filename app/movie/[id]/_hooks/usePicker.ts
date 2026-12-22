"use client"
import { useState } from "react";
import { toast } from "sonner";

const MAX_SEATS_PER_BOOKING = 8;

export const usePicker = () => {


    const [selectedSeat, setSelectedSeat] = useState<string[]>([]);
    const handleToggle = (seatId: string) => {

    setSelectedSeat((current)=> current.includes(seatId) ? current.filter((id)=> id!==seatId) : [...current, seatId]);
    if (selectedSeat.length >= MAX_SEATS_PER_BOOKING) {
        toast.info(`You can only choose up to ${MAX_SEATS_PER_BOOKING} seats per booking.`);
        return;
    }
};
return {handleToggle, selectedSeat}

}