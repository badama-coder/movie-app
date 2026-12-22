"use client";
import { addDays } from "date-fns";
import { PickSeat } from "./PickSeat";
import { StepTitle } from "./StepTitle";
import { SelectionShow } from "./SelectionShow";
import { useEffect, useState } from "react";
import { buildMomentDays, type MomentDay } from "@/lib/moment";
import { usePicker } from "@/app/movie/[id]/_hooks/usePicker";

type SeatSectionProps = {
  hall: string;
  time: string;
  movie: Movie;
};

export const SeatSection = (props: SeatSectionProps) => {
  const booking = usePicker(props);
  
  const { hall, time, movie } = props;
  
  const [days, setDays] = useState<MomentDay[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  useEffect(() => {
    const generated = buildMomentDays(new Date());
    setDays(generated);
    setSelectedDate(generated[0].isoDate);
  }, []);

  const handleSelectDay = (isoDate: string) => {
    setSelectedDate(isoDate);
    setSelectedTime(null);
  };

  const isActive = time === selectedTime;

  const {handleToggle, selectedSeat} = usePicker();


  return (
    <div className="w-full px-8 py-12 max-w-7xl">
      <StepTitle step="01" title="Pick your moment" detail="Asia/Ulaanbaatar" />
      <div className="grid grid-cols-7 gap-3 w-fit mb-7">
        {days.map((day) => {
          const isSelected = day.isoDate === selectedDate;
          return (
            <button
              key={day.isoDate}
              type="button"
              onClick={() => handleSelectDay(day.isoDate)}
              className={`flex flex-col  items-center rounded-2xl border px-3 py-3 transition ${
                isSelected ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-200 bg-white text-neutral-900"
              }`}
            >
              <span className="text-[11px] font-semibold opacity-75">{day.topLabel}</span>
              <span className="mt-1 text-sm font-semibold">{day.dateLabel}</span>
            </button>
          );
        })}
      </div>

      <button
        key={time}
        type="button"
        onClick={() => setSelectedTime(time)}
        className={`rounded-xl border px-4 py-2 text-sm font-medium mb-7 transition ${isActive ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-200 bg-white text-neutral-900"}`}
      >
        {time}
      </button>

      <div className="flex gap-8">
        <div className="flex-1 ">
          <StepTitle step="02" title="Find your favorite seat" detail={hall} />

          <PickSeat movie={movie} isActive={isActive} onToggle={handleToggle}  />
        </div>
        <SelectionShow selectedDate={selectedDate} selectedTime={selectedTime} hall={hall} selectedSeat={selectedSeat}/>
      </div>
    </div>
  );
};
