export type CalendarDay = {
  weekday: string;
  date: number;
  marker: "booked" | "suggested" | "none";
};

export function MonthStrip({ days, selectedDay, onSelect }: {
  days: CalendarDay[];
  selectedDay: number;
  onSelect: (day: number) => void;
}) {
  return (
    <div className="month-strip" role="tablist" aria-label="August dates">
      {days.map((day) => (
        <button key={day.date} type="button" role="tab" aria-selected={selectedDay === day.date}
          className={selectedDay === day.date ? "is-selected" : ""} onClick={() => onSelect(day.date)}>
          <span>{day.weekday}</span><strong>{day.date}</strong>
          <i className={`day-marker day-marker--${day.marker}`} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
