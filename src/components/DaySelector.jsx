import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';

function formatDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function isSameDay(d1, d2) {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

export default function DaySelector({ selectedDate, onDateChange }) {
  const today = new Date();
  const isToday = isSameDay(selectedDate, today);

  const goBack = () => {
    const prev = new Date(selectedDate);
    prev.setDate(prev.getDate() - 1);
    onDateChange(prev);
  };

  const goForward = () => {
    const next = new Date(selectedDate);
    next.setDate(next.getDate() + 1);
    if (next <= today) onDateChange(next);
  };

  const goToday = () => onDateChange(new Date());

  return (
    <div className="day-selector">
      <button className="day-nav-btn" onClick={goBack} aria-label="Previous day">
        <ChevronLeft size={18} />
      </button>

      <div className="day-display">
        <CalendarDays size={16} className="day-icon" />
        <span className="day-label">
          {isToday ? 'Today' : formatDate(selectedDate)}
        </span>
        {isToday && <span className="day-date">{formatDate(selectedDate)}</span>}
      </div>

      <button
        className="day-nav-btn"
        onClick={goForward}
        disabled={isToday}
        aria-label="Next day"
      >
        <ChevronRight size={18} />
      </button>

      {!isToday && (
        <button className="day-today-btn" onClick={goToday}>
          Today
        </button>
      )}
    </div>
  );
}

export { isSameDay };
