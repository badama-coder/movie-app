"use client"
import { useState } from "react";
import { toast } from "sonner";

export type BookingSelection = BookingMovieProps & {
    isCheckoutOpen: boolean;
    setIsCheckoutOpen: (isOpen: boolean) => void;
    availability: {
    bookedSeatIds: string[];
    isLoading: boolean;
    refresh: () => void;
  };
  screeningHasStarted: boolean;
  canContinue: boolean;
  selectedSeatIds: string[];
  selectedSeats: SeatInfo[];
  total: number;
  toggleSeat: (seatId: string) => void;
  clearSeats: () => void;
}



export const usePicker = (props: BookingMovieProps) => {
const MAX_SEATS_PER_BOOKING = 8;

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