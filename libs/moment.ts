import { addDays, format, startOfDay } from "date-fns";

export interface MomentDay {
  isoDate: string;
  topLabel: string;
  dateLabel: string;
}

export function buildMomentDays(baseDate: Date): MomentDay[] {
  const start = startOfDay(baseDate);

  return Array.from({ length: 7 }, (_, idx) => {
    const current = addDays(start, idx);

    const topLabel =
      idx === 0
        ? "TODAY"
        : idx === 1
          ? "TOMORROW"
          : format(current, "EEE").toUpperCase();

    return {
      isoDate: format(current, "yyyy-MM-dd"),
      topLabel,
      dateLabel: format(current, "MMM d"),
    };
  });
}
