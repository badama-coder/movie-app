"use client";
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
};

export const usePicker = (props: SeatSectionProps) => {
  const MAX_SEATS_PER_BOOKING = 8;

  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [booking, setBooking] = useState();
  const handleToggle = (seatId: string) => {
    setSelectedSeats((current) => (current.includes(seatId) ? current.filter((id) => id !== seatId) : [...current, seatId]));
    if (selectedSeats.length >= MAX_SEATS_PER_BOOKING) {
      toast.info(`You can only choose up to ${MAX_SEATS_PER_BOOKING} seats per booking.`);
      return;
    }
  };


  return { handleToggle, selectedSeats };
};

// put filename, data, {access:"private", allowOverWrite:true}
// ticketidrandom.json
// movieid-data-time.json {bookedSeats:[]}
// useRouter()=> push(`/tickets/id`)

//get -> blob storage json parse
